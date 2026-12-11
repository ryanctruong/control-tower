import { ArrowUpRight, Cloud, Sparkles, Target, Users } from "lucide-react";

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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map(({ label, value, change, detail, icon: Icon, budget }) => (
                    <article
                        key={label}
                        className="flex min-w-0 flex-col rounded-2xl border border-foam-green bg-white/70 px-5 py-4 sm:px-6"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <h2 className="min-w-0 text-sm font-medium leading-6 text-stone-600">{label}</h2>
                            <Icon className="mt-1 h-4 w-4 shrink-0 text-forest-green/60" aria-hidden="true" />
                        </div>

                        <p className="mt-2 text-4xl font-semibold tracking-tight text-forest-green tabular-nums">{value}</p>

                        <div className="mt-3 flex min-h-16 flex-col justify-end border-t border-foam-green/70 pt-3">
                            {budget !== undefined ? (
                                <>
                                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                        <span className="font-medium text-forest-green tabular-nums">${(budget.limit - budget.spent).toFixed(2)} remaining</span>
                                        <span className="text-stone-600 tabular-nums">{Math.round((budget.spent / budget.limit) * 100)}% used</span>
                                    </div>
                                    <div
                                        className="mt-2 h-1.5 overflow-hidden rounded-full bg-foam-green"
                                        role="progressbar"
                                        aria-label={`${label} budget used`}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-valuenow={(budget.spent / budget.limit) * 100}
                                    >
                                        <div className="h-full rounded-full bg-forest-green" style={{ width: `${Math.min(100, (budget.spent / budget.limit) * 100)}%` }} />
                                    </div>
                                </>
                            ) : change && (
                                <span className="inline-flex items-center gap-1 text-sm font-semibold text-forest-green tabular-nums">
                                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                    {change}
                                </span>
                            )}
                            <p className="mt-2 text-xs text-stone-600">{detail}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Metrics;
