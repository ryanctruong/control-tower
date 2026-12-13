import type { OverviewMetrics } from "../data/overview";
import apiClient from "./client";

export const getPwebTraffic = async () => {
    const response = await apiClient.get<OverviewMetrics>("/overview/pweb-traffic");
    return response.data;
};
