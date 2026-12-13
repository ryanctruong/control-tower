import { useState, useEffect } from "react";

import Metrics from "./components/Metrics"
import Spending from "./components/Spending";
import TotalSpending from "./components/TotalSpending";
import Traffic from "./components/Traffic";
import Health from "./components/Health";
import Activity from "./components/Activity";

import { getOverview } from "../../api/overview";
import type { OverviewMetrics } from "../../data/overview";

const Overview = () => {
    const [data, setData] = useState<OverviewMetrics | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getOverview();
            setData(data);
        };
        fetchData();
    }, []);


    return (
        <div className="overview-dashboard w-full max-w-6xl flex flex-col gap-4">
            <Metrics data={data} />
            <div className="overview-chart-row grid min-h-0 grid-cols-1 gap-4 md:grid-cols-[3fr_2fr]">
                <Spending data={data} />
                <Traffic data={data} />
            </div>
            <div className="grid min-h-0 grid-cols-1 gap-4 md:grid-cols-3">
                <Health data={data} />
                <TotalSpending data={data} />
                <Activity />
            </div>
        </div>
    )
}

export default Overview;