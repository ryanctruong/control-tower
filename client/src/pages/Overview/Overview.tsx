import { useState, useEffect } from "react";

import Box from "../../components/Box";
import Metrics from "./components/Metrics"
import Traffic from "./components/Traffic";
import Health from "./components/Health";
import Activity from "./components/Activity";
import { Cloud } from "lucide-react";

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
        <div className="w-full h-full max-w-6xl flex flex-col items-center justify-center gap-4">
            <Metrics data={data}/>
            <div className="w-full max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-[7fr_3fr] gap-4">
                    <Box label="Cloud & AI Spending" icon={Cloud} className="p-4 sm:px-5"></Box>
                    <Traffic data={data}/>
                </div>
            </div>
            <div className="w-full max-w-6xl">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Health data={data}/>
                    <Activity />
                </div>
            </div>
        </div>
    )
}

export default Overview;