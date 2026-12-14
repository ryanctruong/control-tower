import LoadingIndicator from "../../../components/LoadingIndicator";
import { useState } from "react";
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
    const [selectedService, setSelectedService] = useState<string | null>(null);
    const [previewService, setPreviewService] = useState<string | null>(null);
    const activeService = previewService ?? selectedService;
    const spending = data?.net_cost_current_month;
    const services = [...(spending?.services ?? [])]
        .sort((a, b) => Math.abs(b.net_cost) - Math.abs(a.net_cost) || a.service.localeCompare(b.service))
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
                        <svg viewBox="0 0 256 256" className="h-full w-full" role="img" aria-label={`Monthly service spending: ${money.format(spending?.total ?? 0)}. Service breakdown below.`}>
                            <circle cx="128" cy="128" r={radius} fill="none" stroke="var(--color-foam-green)" strokeOpacity="0.35" strokeWidth="24" />
                            {segments.filter(service => service.length > 0).map(service => (
                                <path key={service.service} d={slicePath(service.offset, service.length)} fill="none"
                                    stroke={service.color} strokeWidth={activeService === service.service ? 30 : 24}
                                    opacity={active && active.service !== service.service ? 0.35 : 1}
                                    onMouseEnter={() => setPreviewService(service.service)}
                                    onMouseLeave={() => setPreviewService(null)}
                                    onClick={() => setSelectedService(current => current === service.service ? null : service.service)}
                                    className="cursor-pointer transition-[opacity,stroke-width] duration-150 motion-reduce:transition-none"
                                />
                            ))}
                        </svg>
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-12 text-center">
                            <p className="w-full wrap-break-word text-xs leading-4 text-stone-500">{active?.service ?? "Month to date"}</p>
                            <p className="mt-1 max-w-full wrap-break-word text-xl font-semibold tracking-tight text-forest-green tabular-nums">{serviceMoney(active?.net_cost ?? spending?.total ?? 0)}</p>
                            <p className="mt-1 text-xs text-stone-500">{active ? `${(Math.abs(active.net_cost) / magnitude * 100).toFixed(1)}% of ${hasCredits ? "absolute costs" : "spending"}` : "Total spending"}</p>
                        </div>
                    </div>
                    {services.length > 0 && (
                        <ul className="mt-2 shrink-0 divide-y divide-foam-green/70" aria-label="Services ranked by cost magnitude">
                            {services.map(service => (
                                <li key={service.service}>
                                    <button type="button"
                                        aria-pressed={selectedService === service.service}
                                        onClick={() => setSelectedService(current => current === service.service ? null : service.service)}
                                        onMouseEnter={() => setPreviewService(service.service)}
                                        onMouseLeave={() => setPreviewService(null)}
                                        onFocus={() => setPreviewService(service.service)}
                                        onBlur={() => setPreviewService(null)}
                                        onKeyDown={event => { if (event.key === "Escape") { setSelectedService(null); setPreviewService(null); } }}
                                        className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest-green ${activeService === service.service ? "bg-foam-green/40" : "hover:bg-foam-green/20"}`}>
                                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: service.color }} aria-hidden="true" />
                                        <span className="min-w-0 flex-1 wrap-break-word leading-4 text-stone-600">{service.service}</span>
                                        <span className="shrink-0 text-right">
                                            <span className="block font-medium text-forest-green tabular-nums">{serviceMoney(service.net_cost)}</span>
                                            <span className="mt-0.5 block text-[10px] text-stone-500 tabular-nums">{(Math.abs(service.net_cost) / magnitude * 100).toFixed(1)}%</span>
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                    {services.length === 0 && <p className="pb-4 text-center text-xs text-stone-500">No service spending this month.</p>}
                    {hasCredits && <p className="mt-3 text-xs text-stone-500">Ring sizes show absolute costs. Negative amounts are credits included in the total.</p>}
                </>
            )}
        </Box>
    );
};

export default TotalSpending;
