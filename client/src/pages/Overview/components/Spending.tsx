import LoadingIndicator from "../../../components/LoadingIndicator";
import { useId, useState } from "react";
import { Cloud } from "lucide-react";
import Box from "../../../components/Box";
import type { OverviewProps } from "../../../data/overview";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateLabel = (value: string) => new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", timeZone: "UTC",
}).format(new Date(`${value}T00:00:00Z`));

const Spending = ({ data, sections }: OverviewProps) => {
    const titleId = useId();
    const [activeWeek, setActiveWeek] = useState<string | null>(null);
    const gcp = data?.net_cost_current_month;
    const vertex = data?.vertex_ai_net_cost_current_month;
    const dates = [...new Map([...(gcp?.weekly ?? []), ...(vertex?.weekly ?? [])]
        .map(week => [week.week_start, week])).values()]
        .sort((a, b) => a.week_start.localeCompare(b.week_start));
    const monthStart = dates[0]?.week_start.slice(0, 7) + "-01";
    const monthDate = new Date(`${monthStart}T00:00:00Z`);
    const monthEnd = new Date(Date.UTC(monthDate.getUTCFullYear(), monthDate.getUTCMonth() + 1, 0));
    const isoDate = (date: Date) => date.toISOString().slice(0, 10);
    const monthWeeks: { start: string; end: string }[] = [];
    if (dates.length > 0) {
        const cursor = new Date(monthDate);
        while (cursor <= monthEnd) {
            const end = new Date(cursor);
            end.setUTCDate(end.getUTCDate() + (7 - end.getUTCDay()) % 7);
            monthWeeks.push({ start: isoDate(cursor), end: isoDate(end < monthEnd ? end : monthEnd) });
            cursor.setUTCDate(cursor.getUTCDate() + (7 - cursor.getUTCDay()) % 7 + 1);
        }
    }
    const weeks = monthWeeks.map(week => ({
        ...week,
        end: dates.find(item => item.week_start === week.start)?.week_end ?? week.end,
        gcp: gcp?.weekly.find(item => item.week_start === week.start)?.net_cost,
        vertex: vertex?.weekly.find(item => item.week_start === week.start)?.net_cost,
    }));
    const values = weeks.flatMap(week => [week.gcp, week.vertex])
        .filter((value): value is number => value !== undefined);
    const low = Math.min(0, ...values);
    const high = Math.max(0, ...values);
    const range = high - low || 1;
    const minimum = low < 0 ? low - range * 0.1 : 0;
    const maximum = high > 0 ? high + range * 0.1 : low < 0 ? 0 : 1;
    const left = 62, right = 608, top = 16, bottom = 184;
    const x = (date: string) => left + (new Date(`${date}T00:00:00Z`).getTime() - monthDate.getTime())
        / (monthEnd.getTime() - monthDate.getTime()) * (right - left);
    const y = (value: number) => bottom - (value - minimum) / (maximum - minimum) * (bottom - top);
    const paths = (key: "gcp" | "vertex") => {
        const segments: { line: string; area: string }[] = [];
        let points: { date: string; value: number }[] = [];
        const finish = () => {
            if (points.length === 0) return;
            const line = points.map((point, index) => `${index === 0 ? "M" : "L"}${x(point.date)},${y(point.value)}`).join(" ");
            segments.push({ line, area: `${line} L${x(points.at(-1)!.date)},${y(0)} L${x(points[0].date)},${y(0)} Z` });
            points = [];
        };
        weeks.forEach((week, index) => {
            const value = week[key];
            if (value === undefined) { finish(); return; }
            if (points.length === 0) points.push({ date: week.start, value });
            points.push({ date: week.end, value });
            if (index === weeks.length - 1) finish();
        });
        return segments;
    };
    const selected = weeks.find(week => week.start === activeWeek)
        ?? weeks.filter(week => week.gcp !== undefined || week.vertex !== undefined).at(-1);
    const ticks = weeks.length > 0 ? [1, 8, 15, 22, monthEnd.getUTCDate()]
        .map(day => `${monthStart.slice(0, 8)}${String(day).padStart(2, "0")}`) : [];

    return (
        <Box label="Cloud & AI Spending" icon={Cloud} className="min-h-0 p-4 sm:px-5" contentClassName="overview-card-content">
            {!gcp && !vertex && (sections.billing === "loading" || sections.vertex_billing === "loading") ? (
                <LoadingIndicator />
            ) : weeks.length === 0 ? (
                <p className="py-12 text-center text-sm text-stone-500">{sections.billing === "error" || sections.vertex_billing === "error" ? "Unable to load spending data." : "No weekly spending available for this month."}</p>
            ) : (
                <>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <p className="text-stone-500">{dateLabel(weeks[0].start).split(" ")[0]} · Weekly costs</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                            <span className="flex items-center gap-2 text-forest-green">
                                <span className="w-5 border-t-2 border-forest-green" aria-hidden="true" />
                                GCP total <strong className="font-medium tabular-nums">{(gcp ? money.format(gcp.total) : sections.billing === "loading" ? "Loading…" : "Unavailable")}</strong>
                            </span>
                            <span className="flex items-center gap-2 text-forest-green">
                                <span className="w-5 border-t-2 border-dashed border-foam-green" aria-hidden="true" />
                                Vertex AI <strong className="font-medium tabular-nums">{(vertex ? money.format(vertex.total) : sections.vertex_billing === "loading" ? "Loading…" : "Unavailable")}</strong>
                            </span>
                        </div>
                    </div>
                    <div className="mt-3 overflow-x-auto">
                        <svg viewBox="0 0 640 224" className="w-full min-w-80" role="group">
                            <defs>
                                {(["gcp", "vertex"] as const).map(key => (
                                    <linearGradient key={key} id={`${titleId}-${key}-fill`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor={key === "gcp" ? "var(--color-forest-green)" : "var(--color-foam-green)"} stopOpacity="0.22" />
                                        <stop offset="100%" stopColor={key === "gcp" ? "var(--color-forest-green)" : "var(--color-foam-green)"} stopOpacity="0.03" />
                                    </linearGradient>
                                ))}
                            </defs>
                            {(["gcp", "vertex"] as const).flatMap(key => paths(key).map((segment, index) => (
                                <path key={`${key}-${index}`} d={segment.area} fill={`url(#${titleId}-${key}-fill)`} />
                            )))}
                            {Array.from({ length: 5 }, (_, index) => {
                                const value = minimum + (maximum - minimum) * index / 4;
                                return (
                                    <g key={index}>
                                        <line x1={left} x2={right} y1={y(value)} y2={y(value)} stroke="var(--color-foam-green)" strokeOpacity="0.3" strokeDasharray="3 5" />
                                        <text x={left - 10} y={y(value) + 4} textAnchor="end" className="fill-stone-500 text-[11px]">{money.format(value)}</text>
                                    </g>
                                );
                            })}
                            {(["gcp", "vertex"] as const).map(key => (
                                <g key={key} fill="white" stroke={key === "gcp" ? "var(--color-forest-green)" : "var(--color-foam-green)"}>
                                    {paths(key).map((segment, index) => (
                                        <path key={index} d={segment.line} fill="none" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={key === "vertex" ? "6 5" : undefined} />
                                    ))}
                                    {weeks.map(week => week[key] !== undefined && (
                                        <circle key={week.start} cx={x(week.end)} cy={y(week[key])} r={selected?.start === week.start ? 4.5 : 3} strokeWidth="2" />
                                    ))}
                                </g>
                            ))}
                            {weeks.map(week => (
                                <g key={week.start} tabIndex={0} role="img"
                                    aria-label={`${dateLabel(week.start)} to ${dateLabel(week.end)}: GCP ${week.gcp === undefined ? "unavailable" : money.format(week.gcp)}, Vertex AI ${week.vertex === undefined ? "unavailable" : money.format(week.vertex)}`}
                                    onFocus={() => setActiveWeek(week.start)} onMouseEnter={() => setActiveWeek(week.start)}
                                    onBlur={() => setActiveWeek(null)} onMouseLeave={() => setActiveWeek(null)}
                                    className="outline-none focus-visible:[&>rect]:stroke-forest-green">
                                    <rect x={x(week.start)} y={top} width={Math.max(8, x(week.end) - x(week.start))} height={bottom - top + 8} fill="transparent" rx="4" />
                                </g>
                            ))}
                            {ticks.map(tick => (
                                <text key={tick} x={x(tick)} y={bottom + 24} textAnchor="middle" className="fill-stone-500 text-[11px]">{dateLabel(tick)}</text>
                            ))}
                        </svg>
                    </div>
                    {selected && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-foam-green/40 pt-3 text-xs tabular-nums">
                            <span className="text-stone-500">{dateLabel(selected.start)}–{dateLabel(selected.end)}</span>
                            <span className="text-forest-green">GCP {selected.gcp === undefined ? "Unavailable" : money.format(selected.gcp)}</span>
                            <span className="text-forest-green">Vertex AI {selected.vertex === undefined ? "Unavailable" : money.format(selected.vertex)}</span>
                        </div>
                    )}
                </>
            )}
        </Box>
    );
};

export default Spending;
