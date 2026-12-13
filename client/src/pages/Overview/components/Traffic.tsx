import { ChartGantt, LoaderCircle } from "lucide-react";

import Box from "../../../components/Box";
import Pill from "../../../components/Pill";

import type { OverviewMetrics } from "../../../data/overview";

const Traffic = ({ data }: { data: OverviewMetrics | null }) => {
    const calculateChange = (current: number | null, previous: number | null) => {
        if (current === null || previous === null || previous === 0) return null;
        return ((current - previous) / previous) * 100;
    };

    const trafficMetrics = data
        ? [
            {
                label: "Total Unique Visitors",
                current: data.unique_visits_last_30,
                previous: data.unique_visits_previous_30,
            },
            {
                label: "Total Page Views",
                current: data.home_page_views_last_30
                    + data.changelog_page_views_last_30
                    + data.article_page_views_last_30,
                previous: data.home_page_views_previous_30
                    + data.changelog_page_views_previous_30
                    + data.article_page_views_previous_30,
            },
            {
                label: "Total Submissions",
                current: data.contact_submissions_last_30,
                previous: data.contact_submissions_previous_30,
            },
            {
                label: "Avg Session Length",
                current: data.avg_session_length_seconds_last_30,
                previous: data.avg_session_length_seconds_previous_30,
            },
        ].map(({ label, current, previous }) => ({
            label,
            value: current,
            change: calculateChange(current, previous),
        }))
        : [];

    return (
        <Box
            label="Traffic Overview"
            icon={ChartGantt}
            className="p-4 sm:px-5"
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
                    {data === null ? (
                        <tr>
                            <td colSpan={3} className="py-3">
                                <div role="status" className="flex justify-center">
                                    <LoaderCircle
                                        className="h-5 w-5 animate-spin text-forest-green motion-reduce:animate-none"
                                        aria-hidden="true"
                                    />
                                </div>
                            </td>
                        </tr>
                    ) : (
                        trafficMetrics.map(({ label, value, change }) => (
                            <tr key={label}>
                                <th scope="row" className="w-1/2 wrap-break-word py-3 pr-3 text-left font-normal text-stone-600">
                                    {label}
                                </th>
                                <td className="w-1/4 wrap-break-word py-3 pr-2 text-right font-medium text-forest-green tabular-nums">
                                    {value}
                                </td>
                                <td className="py-3 text-right">
                                    <Pill change={change} />
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </Box>
    );
};

export default Traffic;
