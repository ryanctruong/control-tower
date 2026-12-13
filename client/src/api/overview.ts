import type { OverviewMetrics, OverviewSection } from "../data/overview";
import apiClient from "./client";

type Handlers = {
    onResult: (section: OverviewSection, data: Partial<OverviewMetrics>) => void;
    onSectionError: (section: OverviewSection) => void;
    onComplete: () => void;
    onInterrupted: () => void;
};

export const subscribeToOverview = (handlers: Handlers) => {
    const source = new EventSource(`${apiClient.defaults.baseURL}/overview`);
    source.addEventListener("result", event => {
        const { section, data } = JSON.parse(event.data);
        handlers.onResult(section, data);
    });
    source.addEventListener("section_error", event => {
        handlers.onSectionError(JSON.parse(event.data).section);
    });
    source.addEventListener("complete", () => {
        source.close();
        handlers.onComplete();
    });
    source.onerror = () => {
        source.close();
        handlers.onInterrupted();
    };
    return () => source.close();
};
