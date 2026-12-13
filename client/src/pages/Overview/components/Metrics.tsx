import { Cloud, Sparkles, Target, Users } from "lucide-react";
import { calculateChange } from "../../../utils/calculateChange";

import type { OverviewProps, OverviewSection } from "../../../data/overview";
import MetricCard from "../../../components/MetricCard";

type Metric = {
    section?: OverviewSection;
    label: string;
    value: string;
    change?: number | null;
    detail: string;
    icon: typeof Users;
    budget?: { limit: number; spent: number };
};

const Metrics = ({ data, sections }: OverviewProps) => {

    const metrics: Metric[] = [
        {
            section: "daily", label: "Daily Visitors",
            value: data.visitors_today?.toString() ?? "Unavailable",
            change: calculateChange(data.visitors_today ?? null, data.visitors_yesterday ?? null),
            detail: "vs. yesterday",
            icon: Users,
        },
        {
            section: "billing", label: "GCP spending",
            value: data.net_cost_current_month ? "$" + data.net_cost_current_month.total.toFixed(2) : "Unavailable",
            detail: "of $25 monthly budget",
            icon: Cloud,
            budget: data.net_cost_current_month ? { limit: 25, spent: data.net_cost_current_month.total } : undefined,
        },
        {
            section: "ai_usage", label: "LLM requests",
            value: data.llm_calls_last_30?.toString() ?? "Unavailable",
            change: calculateChange(data.llm_calls_last_30 ?? null, data.llm_calls_previous_30 ?? null),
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
    ];

    return (
        <section className="w-full max-w-6xl" aria-label="Key metrics">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                {metrics.map((metric) => (
                    <MetricCard
                        key={metric.label}
                        loading={metric.section !== undefined && sections[metric.section] === "loading"}
                        {...metric}
                    />
                ))}
            </div>
        </section>
    )
}

export default Metrics;
