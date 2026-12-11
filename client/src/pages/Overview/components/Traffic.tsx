import Box from "../../../components/Box";
import { ChartGantt } from "lucide-react";

const trafficMetrics = [
    { label: "Page Views", value: "Value", change: "Change %" },
    { label: "Unique Visitors", value: "Value", change: "Change %" },
    { label: "Daily Traffic", value: "Value", change: "Change %" },
    { label: "Conversion Rate", value: "Value", change: "Change %" },
    { label: "Bounce Rate", value: "Value", change: "Change %" },
];

const Traffic = () => {
    return (
        <Box
            label="Traffic Overview"
            icon={ChartGantt}
            className="p-4 sm:px-5"
        >
            <table className="mt-2 w-full table-fixed text-sm">
                <caption className="sr-only">Traffic metrics and percentage changes</caption>
                <thead className="sr-only">
                    <tr>
                        <th scope="col">Metric</th>
                        <th scope="col">Value</th>
                        <th scope="col">Change</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-foam-green/70">
                    {trafficMetrics.map(({ label, value, change }) => (
                        <tr key={label}>
                            <th scope="row" className="w-1/2 wrap-break-word py-3 pr-3 text-left font-normal text-stone-600">
                                {label}
                            </th>
                            <td className="w-1/4 wrap-break-word py-3 pr-2 text-right font-medium text-forest-green tabular-nums">
                                {value}
                            </td>
                            <td className="w-1/4 wrap-break-word py-3 text-right text-xs text-stone-500 tabular-nums">
                                {change}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Box>
    );
};

export default Traffic;
