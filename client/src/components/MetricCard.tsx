import { ArrowUpRight } from "lucide-react";

type MetricCardProps = {
    label: string;
    value: string;
    change?: string;
    detail: string;
    icon: typeof ArrowUpRight;
    budget?: { limit: number; spent: number };
};

const MetricCard = ({ label, value, change, detail, icon: Icon, budget }: MetricCardProps) => {
    return (
        <article
            className="flex min-w-0 flex-col rounded-2xl border border-foam-green bg-white/70 px-4 py-3 sm:px-5"
        >
            <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 text-sm font-medium leading-5 text-stone-600">{label}</h2>
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-forest-green/60" aria-hidden="true" />
            </div>

            <p className="mt-1.5 text-3xl font-semibold tracking-tight text-forest-green tabular-nums">{value}</p>

            <div className="mt-2 flex min-h-14 flex-col justify-end border-t border-foam-green/70 pt-2">
                {budget !== undefined ? (
                    <>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-medium text-forest-green tabular-nums">${(budget.limit - budget.spent).toFixed(2)} remaining</span>
                            <span className="text-stone-600 tabular-nums">{Math.round((budget.spent / budget.limit) * 100)}% used</span>
                        </div>
                        <div
                            className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-foam-green"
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
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-green tabular-nums">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        {change}
                    </span>
                )}
                <p className="mt-1.5 text-xs text-stone-600">{detail}</p>
            </div>
        </article>
    );
};

export default MetricCard;
