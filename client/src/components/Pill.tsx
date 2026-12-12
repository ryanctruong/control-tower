import { ArrowDown, ArrowUp } from "lucide-react";

type PillProps = {
    change: number | null;
};

const Pill = ({ change }: PillProps) => {
    const roundedChange = change === null ? null : Number(change.toFixed(2));
    const isPositive = roundedChange !== null && roundedChange > 0;
    const isNegative = roundedChange !== null && roundedChange < 0;
    const Icon = isPositive ? ArrowUp : isNegative ? ArrowDown : null;

    return (
        <span
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-xs font-medium tabular-nums ${
                isPositive
                    ? "bg-foam-green/30 text-forest-green"
                    : isNegative
                        ? "bg-red/10 text-dark-red"
                        : "bg-stone-100 text-stone-600"
            }`}
        >
            {Icon && <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />}
            {roundedChange === null ? "N/A" : `${isPositive ? "+" : ""}${roundedChange.toFixed(2)}%`}
        </span>
    );
};

export default Pill;
