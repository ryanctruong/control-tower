import LoadingIndicator from "../../../components/LoadingIndicator";
import { useId, useState } from "react";
import { ChartPie } from "lucide-react";
import Box from "../../../components/Box";
import type { OverviewProps } from "../../../data/overview";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const serviceMoney = (value: number) => value !== 0 && Math.abs(value) < 0.01
    ? `${value < 0 ? "−" : ""}<$0.01`
    : money.format(value);
const palette = [
    "var(--color-forest-green)",
    "#63866b",
    "#91a56b",
    "#407e80",
    "#b3be8c",
    "#617456",
    "#86ada1",
    "#a39761",
];

const TotalSpending = ({ data, sections }: OverviewProps) => {
    const tooltipId = useId();
    const [activeService, setActiveService] = useState<string | null>(null);
    const spending = data?.net_cost_current_month;
    const services = [...(spending?.services ?? [])]
        .sort((a, b) => a.service.localeCompare(b.service))
        .map((service, index) => ({
            ...service,
            color: palette[index] ?? `hsl(${(index * 137.508) % 115 + 65} 24% ${35 + (index % 3) * 12}%)`,
        }))
        .filter(service => service.net_cost !== 0);
    const magnitude = services.reduce((sum, service) => sum + Math.abs(service.net_cost), 0);
    const hasCredits = services.some(service => service.net_cost < 0);
    const radius = 100;
    const circumference = 2 * Math.PI * radius;
    const segments = services.map((service, index) => ({
        ...service,
        length: magnitude ? Math.abs(service.net_cost) / magnitude * circumference : 0,
        offset: magnitude ? services.slice(0, index).reduce((sum, item) => sum + Math.abs(item.net_cost), 0) / magnitude * circumference : 0,
    }));

    const active = services.find(service => service.service === activeService);
    const slicePath = (offset: number, length: number) => {
        const start = offset / circumference * Math.PI * 2 - Math.PI / 2;
        const end = start + length / circumference * Math.PI * 2;
        const middle = (start + end) / 2;
        const point = (angle: number) => `${128 + Math.cos(angle) * radius},${128 + Math.sin(angle) * radius}`;
        return `M${point(start)} A${radius},${radius} 0 0 1 ${point(middle)} A${radius},${radius} 0 0 1 ${point(end)}`;
    };

    return (
        <Box label="Total spending" icon={ChartPie} className="min-h-0 p-4 sm:px-5" contentClassName="overview-card-content overview-donut-content">
            {sections.billing === "error" ? (<p role="status" className="py-3 text-sm text-stone-500">Unable to load this section.</p>) : sections.billing === "loading" ? (
                <LoadingIndicator />
            ) : (
                <>
                    <div className="overview-donut-chart relative">
                        <svg viewBox="0 0 256 256" className="h-full w-full" role="group" aria-label={`Monthly service spending: ${money.format(spending?.total ?? 0)}`}>
                            <circle cx="128" cy="128" r={radius} fill="none" stroke="var(--color-foam-green)" strokeOpacity="0.35" strokeWidth="28" />
                            {segments.filter(service => service.length > 0).map(service => (
                                <path key={service.service} d={slicePath(service.offset, service.length)} fill="none"
                                    stroke={service.color} strokeWidth={activeService === service.service ? 34 : 28}
                                    tabIndex={0} role="img"
                                    aria-label={`${service.service}: ${serviceMoney(service.net_cost)}`}
                                    aria-describedby={activeService === service.service ? tooltipId : undefined}
                                    onMouseEnter={() => setActiveService(service.service)}
                                    onMouseLeave={() => setActiveService(null)}
                                    onFocus={() => setActiveService(service.service)}
                                    onBlur={() => setActiveService(null)}
                                    onClick={() => setActiveService(service.service)}
                                    onKeyDown={event => { if (event.key === "Escape") setActiveService(null); }}
                                    className="cursor-pointer outline-none focus-visible:stroke-36"
                                />
                            ))}
                            <text x="128" y="118" textAnchor="middle" className="pointer-events-none fill-stone-500 text-sm">Total</text>
                            <text x="128" y="150" textAnchor="middle" className="pointer-events-none fill-forest-green text-2xl font-semibold tabular-nums">{money.format(spending?.total ?? 0)}</text>
                        </svg>
                        {active && (
                            <div id={tooltipId} role="tooltip" className="pointer-events-none absolute bottom-2 left-1/2 z-10 w-max max-w-full -translate-x-1/2 rounded-lg border border-foam-green bg-pale-cream px-3 py-2 text-center text-xs shadow-sm">
                                <p className="font-medium text-stone-700">{active.service}</p>
                                <p className="mt-1 tabular-nums text-forest-green">{serviceMoney(active.net_cost)}</p>
                            </div>
                        )}
                    </div>
                    {services.length === 0 && <p className="pb-4 text-center text-xs text-stone-500">No service spending this month.</p>}
                    {hasCredits && <p className="mt-3 text-xs text-stone-500">Ring sizes show absolute costs. Negative amounts are credits included in the total.</p>}
                </>
            )}
        </Box>
    );
};

export default TotalSpending;
