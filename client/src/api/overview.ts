import type { OverviewMetrics } from "../data/overview";
import apiClient from "./client";

export const getOverview = async () => {
    const response = await apiClient.get<OverviewMetrics>("/overview");
    return response.data;
};
