import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../server.mjs";

async function serve(t, options) {
  const server = createApp(options).listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  return `http://127.0.0.1:${server.address().port}`;
}
const local = { API_AUTH_MODE: "none" };

test("private API receives server-generated token, never browser credentials", async (t) => {
  const url = await serve(t, {
    env: { API_BASE_URL: "https://private.example" },
    auth: {
      getIdTokenClient: async (audience) => {
        assert.equal(audience, "https://private.example");
        return {
          getRequestHeaders: async () =>
            new Headers({ Authorization: "Bearer server-token" }),
        };
      },
    },
    fetchApi: async (target, options) => {
      assert.equal(target.href, "https://private.example/api/health?check=1");
      assert.equal(options.headers.get("authorization"), "Bearer server-token");
      assert.equal(options.headers.get("cookie"), null);
      assert.equal(options.redirect, "error");
      return Response.json({ status: "ok" });
    },
  });
  const response = await fetch(`${url}/api/health?check=1`, {
    headers: { Authorization: "Bearer untrusted", Cookie: "session=untrusted" },
  });
  assert.deepEqual(await response.json(), { status: "ok" });
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test(
  "SSE arrives before upstream completion and disconnect aborts upstream",
  { timeout: 5000 },
  async (t) => {
    let upstreamSignal;
    const url = await serve(t, {
      env: local,
      fetchApi: async (_target, { signal }) => {
        upstreamSignal = signal;
        return new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(
                new TextEncoder().encode("event: start\ndata: {}\n\n"),
              );
              // Leave stream open; a buffering proxy would never deliver the first event.
            },
          }),
          { headers: { "content-type": "text/event-stream" } },
        );
      },
    });
    const controller = new AbortController();
    t.after(() => controller.abort());
    const response = await fetch(`${url}/api/overview`, {
      signal: controller.signal,
    });
    const reader = response.body.getReader();
    const first = await reader.read();
    assert.match(new TextDecoder().decode(first.value), /event: start/);
    const aborted = once(upstreamSignal, "abort");
    controller.abort();
    await aborted;
  },
);

test("upstream failures return a safe 502 and unknown API routes never serve HTML", async (t) => {
  const url = await serve(t, {
    env: local,
    fetchApi: async (target) => {
      if (target.pathname === "/api/missing")
        return Response.json({ detail: "Not Found" }, { status: 404 });
      throw new Error("sensitive connection details");
    },
  });
  const failed = await fetch(`${url}/api/health`);
  assert.equal(failed.status, 502);
  assert.deepEqual(await failed.json(), { error: "The API is unavailable." });
  assert.equal((await fetch(`${url}/api/missing`)).status, 404);
});

test("built frontend supports direct navigation", async (t) => {
  const url = await serve(t, { env: local });
  for (const path of ["/", "/projects", "/gcp-costs"]) {
    const response = await fetch(url + path);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /id="root"/);
  }
});

test("unauthenticated mode is rejected in Cloud Run or for remote targets", () => {
  assert.throws(
    () => createApp({ env: { ...local, K_SERVICE: "deployed" } }),
    /requires Google/,
  );
  assert.throws(
    () =>
      createApp({ env: { ...local, API_BASE_URL: "https://remote.example" } }),
    /local development/,
  );
});
