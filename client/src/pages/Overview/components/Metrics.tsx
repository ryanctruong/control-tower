import { Cloud, Sparkles, Target, Users } from "lucide-react";
import { calculateChange } from "../../../utils/calculateChange";

import type { OverviewMetrics } from "../../../data/overview";
import MetricCard from "../../../components/MetricCard";

type Metric = {
    label: string;
    value: string;
    change?: number | null;
    detail: string;
    icon: typeof Users;
    budget?: { limit: number; spent: number };
};

const Metrics = ({ data }: { data: OverviewMetrics | null }) => {

    const metrics: Metric[] = data ? [
        {
            label: "Daily Visitors",
            value: data.visitors_today.toString(),
            change: calculateChange(data.visitors_today, data.visitors_yesterday),
            detail: "vs. yesterday",
            icon: Users,
        },
        {
            label: "GCP spending",
            value: "$" + data.net_cost_current_month.total.toFixed(2),
            detail: "of $25 monthly budget",
            icon: Cloud,
            budget: { limit: 25, spent: data.net_cost_current_month.total },
        },
        {
            label: "LLM requests",
            value: data.llm_calls_last_30.toString(),
            change: calculateChange(data.llm_calls_last_30, data.llm_calls_previous_30),
            detail: "vs. previous 30 days",
            icon: Sparkles,
        },
        {
            label: "Model accuracy",
            value: "94.2%",
            change: 10,
            detail: "vs. previous 30 days",
            icon: Target,
        },
    ] : [
        { label: "Daily Visitors", icon: Users, value: "", detail: "" },
        { label: "GCP spending", icon: Cloud, value: "", detail: "" },
        { label: "LLM requests", icon: Sparkles, value: "", detail: "" },
        { label: "Model accuracy", icon: Target, value: "", detail: "" },
    ];

    return (
        <section className="w-full max-w-6xl" aria-label="Key metrics">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                {metrics.map((metric) => (
                    <MetricCard
                        key={metric.label}
                        loading={data === null}
                        {...metric}
                    />
                ))}
            </div>
        </section>
    )
}

export default Metrics;
