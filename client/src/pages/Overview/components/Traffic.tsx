import LoadingIndicator from "../../../components/LoadingIndicator";
import { ChartGantt } from "lucide-react";
import Box from "../../../components/Box";
import Pill from "../../../components/Pill";

import { calculateChange } from "../../../utils/calculateChange";
import type { OverviewProps, OverviewSection } from "../../../data/overview";

const Traffic = ({ data, sections }: OverviewProps) => {
    const trafficMetrics = [
            {
                section: "visitors" as OverviewSection, label: "Unique Visitors",
                current: data.unique_visits_last_30,
                previous: data.unique_visits_previous_30,
            },
            {
                section: "pages" as OverviewSection, label: "Home Page Views",
                current: data.home_page_views_last_30,
                previous: data.home_page_views_previous_30,
            },
            {
                section: "pages" as OverviewSection, label: "Changelog Page Views",
                current: data.changelog_page_views_last_30,
                previous: data.changelog_page_views_previous_30,
            },
            {
                section: "pages" as OverviewSection, label: "Article Page Views",
                current: data.article_page_views_last_30,
                previous: data.article_page_views_previous_30,
            },
            {
                section: "contact" as OverviewSection, label: "Total Submissions",
                current: data.contact_submissions_last_30,
                previous: data.contact_submissions_previous_30,
            },
            {
                section: "sessions" as OverviewSection, label: "Avg Session Length",
                current: data.avg_session_length_seconds_last_30,
                previous: data.avg_session_length_seconds_previous_30,
            },
        ].map(({ section, label, current, previous }) => ({
            section, label,
            value: current,
            change: calculateChange(current ?? null, previous ?? null),
        }));

    return (
        <Box
            label="Traffic Overview"
            icon={ChartGantt}
            className="min-h-0 p-4 sm:px-5" contentClassName="overview-card-content"
        >
            <table className="mt-2 w-full text-sm">
                <caption className="sr-only">Traffic metrics and percentage changes</caption>
                <thead className="sr-only">
                    <tr>
                        <th scope="col">Metric</th>
                        <th scope="col">Value</th>
                        <th scope="col">Change</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-foam-green/70">
                    {trafficMetrics.map(({ section, label, value, change }) => (
                        <tr key={label}>
                            <th scope="row" className="w-1/2 py-3 pr-3 text-left font-normal text-stone-600">{label}</th>
                            {sections[section] === "loading" ? (
                                <td colSpan={2} className="py-3"><LoadingIndicator /></td>
                            ) : sections[section] === "error" ? (
                                <td colSpan={2} className="py-3 text-right text-stone-500">Unavailable</td>
                            ) : (
                                <>
                                    <td className="py-3 pr-2 text-right font-medium text-forest-green tabular-nums">{value ?? "Unavailable"}</td>
                                    <td className="py-3 text-right"><Pill change={change} /></td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </Box>
    );
};

export default Traffic;
