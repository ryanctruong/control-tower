import express from "express";
import { GoogleAuth } from "google-auth-library";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

export function createApp({
  env = process.env,
  auth = new GoogleAuth(),
  fetchApi = fetch,
  dist = fileURLToPath(new URL("./dist/", import.meta.url)),
} = {}) {
  const api = new URL(env.API_BASE_URL || "http://127.0.0.1:8000");
  const mode = env.API_AUTH_MODE || "google";
  if (!["google", "none"].includes(mode))
    throw new Error("API_AUTH_MODE must be google or none");
  if (env.K_SERVICE && mode === "none")
    throw new Error("Cloud Run requires Google API authentication");
  if (
    mode === "none" &&
    !["localhost", "127.0.0.1", "[::1]", "api"].includes(api.hostname)
  ) {
    throw new Error(
      "Unauthenticated API access is limited to local development",
    );
  }
  if (
    api.pathname !== "/" ||
    api.search ||
    api.hash ||
    api.username ||
    api.password
  )
    throw new Error("API_BASE_URL must be an origin");
  const app = express();
  app.disable("x-powered-by");
  let apiClient;
  app.use("/api", async (request, response) => {
    response.set("Cache-Control", "no-store");
    if (!["GET", "HEAD"].includes(request.method))
      return response.sendStatus(405);
    const controller = new AbortController();
    const disconnect = () => controller.abort();
    response.once("close", disconnect);
    const timer = setTimeout(() => controller.abort(), 300_000);
    try {
      const headers = new Headers({
        Accept: request.get("accept") || "application/json",
      });
      if (mode === "google") {
        apiClient ??= await auth.getIdTokenClient(api.origin);
        const authHeaders = await apiClient.getRequestHeaders();
        for (const [name, value] of authHeaders) headers.set(name, value);
      }

      const target = new URL(api.origin);
      target.pathname = "/api" + request.path;
      target.search = new URL(request.originalUrl, "http://localhost").search;
      const upstream = await fetchApi(target, {
        method: request.method,
        headers,
        signal: controller.signal,
        redirect: "error",
      });
      response.status(upstream.status);
      response.set(
        "Content-Type",
        upstream.headers.get("content-type") || "application/octet-stream",
      );
      response.set("X-Accel-Buffering", "no");
      response.flushHeaders();
      if (upstream.body)
        await pipeline(Readable.fromWeb(upstream.body), response);
      else response.end();
    } catch {
      if (!controller.signal.aborted) console.error("API proxy request failed");
      if (!response.headersSent && !response.destroyed)
        response.status(502).json({ error: "The API is unavailable." });
      else response.destroy();
    } finally {
      clearTimeout(timer);
      response.off("close", disconnect);
    }
  });
  app.use(express.static(dist, { index: false }));
  app.get(["/", "/projects", "/gcp-costs"], (_request, response) => {
    response.set("Cache-Control", "no-store");
    response.sendFile("index.html", { root: dist });
  });
  return app;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createApp().listen(Number(process.env.PORT || 8080), "0.0.0.0", () =>
    console.info("Frontend server started"),
  );
}
