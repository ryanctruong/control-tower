import type { PwebTraffic } from "../data/pweb";
import apiClient from "./client";

export const getPwebTraffic = async () => {
    const response = await apiClient.get<PwebTraffic>("/pweb/traffic");
    return response.data;
};
