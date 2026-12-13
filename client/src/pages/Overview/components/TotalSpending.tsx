import { ChartPie } from "lucide-react";
import Box from "../../../components/Box";
import type { OverviewMetrics } from "../../../data/overview";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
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

const TotalSpending = ({ data }: { data: OverviewMetrics | null }) => {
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
    const radius = 78;
    const circumference = 2 * Math.PI * radius;
    const segments = services.map((service, index) => ({
        ...service,
        length: magnitude ? Math.abs(service.net_cost) / magnitude * circumference : 0,
        offset: magnitude ? services.slice(0, index).reduce((sum, item) => sum + Math.abs(item.net_cost), 0) / magnitude * circumference : 0,
    }));

    return (
        <Box label="Total spending" icon={ChartPie} className="p-4 sm:px-5">
            {data === null ? (
                <p role="status" className="py-12 text-center text-sm text-stone-500">Loading service spending...</p>
            ) : (
                <>
                    <p className="mt-2 text-xs text-stone-500">Month to date by service</p>
                    <div className="relative mx-auto my-4 h-56 w-56 shrink-0">
                        <svg viewBox="0 0 224 224" className="h-full w-full" role="img" aria-label={`Monthly service spending: ${money.format(spending?.total ?? 0)}. Breakdown listed below.`}>
                            <circle cx="112" cy="112" r={radius} fill="none" stroke="var(--color-foam-green)" strokeOpacity="0.35" strokeWidth="26" />
                            {segments.filter(service => service.length > 0).map(service => (
                                <circle key={service.service} cx="112" cy="112" r={radius} fill="none"
                                    stroke={service.color} strokeWidth="26"
                                    strokeDasharray={`${service.length} ${circumference}`}
                                    strokeDashoffset={-service.offset} transform="rotate(-90 112 112)">
                                    <title>{service.service}: {money.format(service.net_cost)}</title>
                                </circle>
                            ))}
                        </svg>
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-12 text-center">
                            <span className="text-xs text-stone-500">Total</span>
                            <strong className="mt-1 max-w-full break-all text-2xl font-semibold tracking-tight tabular-nums text-forest-green">{money.format(spending?.total ?? 0)}</strong>
                        </div>
                    </div>
                    {services.length > 0 ? (
                        <ul className="space-y-3 pb-1 text-xs">
                            {services.map(service => (
                                <li key={service.service} className="flex items-center gap-2">
                                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: service.color }} aria-hidden="true" />
                                    <span className="min-w-0 flex-1 text-stone-600">{service.service}</span>
                                    <span className="shrink-0 font-medium tabular-nums text-forest-green">{money.format(service.net_cost)}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="pb-4 text-center text-xs text-stone-500">No service spending this month.</p>
                    )}
                    {hasCredits && <p className="mt-3 text-xs text-stone-500">Ring sizes show absolute costs. Negative amounts are credits included in the total.</p>}
                </>
            )}
        </Box>
    );
};

export default TotalSpending;
