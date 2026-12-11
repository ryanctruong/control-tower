import { Cloud, Sparkles, Target, Users } from "lucide-react";
import MetricCard from "../../../../components/MetricCard";

type Metric = {
    label: string;
    value: string;
    change?: string;
    detail: string;
    icon: typeof Users;
    budget?: { limit: number; spent: number };
};

const metrics: Metric[] = [
    {
        label: "Website visitors",
        value: "1,234",
        change: "+12.4%",
        detail: "vs. previous 30 days",
        icon: Users,
    },
    {
        label: "GCP spending",
        value: "$8.42",
        detail: "of $25 monthly budget",
        icon: Cloud,
        budget: { limit: 25, spent: 8.42 },
    },
    {
        label: "LLM requests",
        value: "1,234",
        change: "+12.4%",
        detail: "vs. previous 30 days",
        icon: Sparkles,
    },
    {
        label: "Model accuracy",
        value: "94.8%",
        change: "+2.1%",
        detail: "vs. previous 30 days",
        icon: Target,
    },
];

const Metrics = () => {
    return (
        <section className="w-full max-w-6xl" aria-label="Key metrics">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => (
                    <MetricCard
                        key={metric.label}
                        {...metric}
                    />
                ))}
            </div>
        </section>
    )
}

export default Metrics;
