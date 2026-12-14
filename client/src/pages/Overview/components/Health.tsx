import LoadingIndicator from "../../../components/LoadingIndicator";
import Box from "../../../components/Box";

import type { OverviewProps } from "../../../data/overview";
import { CircleCheck, CircleHelp, CircleX, Layers, SquareArrowUpRightExit } from "lucide-react";

const Health = ({ data, sections }: OverviewProps) => {

    return (
        <Box label="Health Overview" icon={Layers} className="min-h-0 p-4 sm:px-5" contentClassName="overview-card-content">
            {sections.cloud_run_health === "error" ? (<p role="status" className="py-3 text-sm text-stone-500">Unable to load this section.</p>) : sections.cloud_run_health === "loading" ? (
                <LoadingIndicator />
            ) : (data.cloud_run_services ?? []).length === 0 ? (
                <p className="mt-2 py-3 text-sm text-stone-500">No services available.</p>
            ) : (
                <ul className="mt-2 divide-y divide-foam-green/70 text-sm">
                    {(data.cloud_run_services ?? []).map(({ name, region, healthy, url, last_transition_time }) => {
                        const StatusIcon = healthy === null ? CircleHelp : healthy ? CircleCheck : CircleX;
                        const status = healthy === null ? "Unknown" : healthy ? "Healthy" : "Unhealthy";

                        return (
                            <li key={`${region}/${name}`} className="flex min-w-0 items-center gap-3 py-1">
                                <StatusIcon
                                    className={`h-4 w-4 shrink-0 ${healthy === null ? "text-stone-500" : healthy ? "text-forest-green" : "text-dark-red"}`}
                                    aria-hidden="true"
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="min-w-0 flex-1 wrap-break-word font-medium text-stone-700">
                                        {name}
                                        <span className="sr-only">: {status}</span>
                                    </p>
                                    <p className="text-stone-500 text-xs">LTT: {last_transition_time ? new Date(last_transition_time).toLocaleDateString() : "N/A"}</p>
                                </div>

                                {url ? (
                                    <a
                                        href={url}
                                        aria-label={`Open ${name} in a new tab`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-forest-green transition-colors hover:bg-foam-green/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-green"
                                    >
                                        <SquareArrowUpRightExit className="h-4 w-4 text-red" aria-hidden="true" />
                                    </a>
                                ) : (
                                    <span className="text-xs text-stone-500">Link unavailable</span>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </Box>
    );
};

export default Health;
