import { ArrowUpRight } from "lucide-react";
import Box from "../components/Box";
import Pill from "../components/Pill";

import LoadingIndicator from "./LoadingIndicator";

type MetricsCardProps = {
    loading?: boolean;
    label: string;
    value: string;
    change?: number | null;
    detail: string;
    icon: typeof ArrowUpRight;
    budget?: { limit: number; spent: number };
};

const MetricsCard = ({ label, value, change, detail, icon: Icon, budget, loading = false }: MetricsCardProps) => {
    return (
        <Box
            label={label}
            icon={Icon}
            className="px-4 py-3 sm:px-5"
        >
            {loading ? <LoadingIndicator /> : (
                <>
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
                ) : change !== undefined && (
                    <span className="self-start">
                        <Pill change={change} />
                    </span>
                )}
                <p className="mt-1.5 text-xs text-stone-600">{detail}</p>
            </div>
                </>
            )}
        </Box>
    );
};

export default MetricsCard;
