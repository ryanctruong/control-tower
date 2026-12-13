import Box from "../../../components/Box";

import type { OverviewMetrics } from "../../../data/overview";
import { Layers, SquareArrowUpRightExit } from "lucide-react";

const Health = ({ data }: { data: OverviewMetrics | null }) => {

    return (
        <Box label="Health Overview" icon={Layers} className="p-4 sm:px-5">
            <ul className="mt-2 divide-y divide-foam-green/70 text-sm text-stone-600">
                {data?.cloud_run_services.map(({ name, healthy, url }) => (
                    <li key={name} className="flex min-w-0 items-center justify-between gap-3 py-1">
                        <div className="flex min-w-0 items-center gap-2">
                            <span
                                className={`h-2.5 w-2.5 shrink-0 rounded-full ${healthy ? "bg-forest-green" : "bg-red"}`}
                                aria-hidden="true"
                            />
                            <span className="min-w-0 wrap-break-word">
                                {name}
                                <span className="sr-only">: {healthy ? "Healthy" : "Unhealthy"}</span>
                            </span>
                        </div>
                        <a
                            href={`${url}`}
                            aria-label={`Open ${name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-forest-green transition-colors hover:bg-foam-green/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-green"
                        >
                            <SquareArrowUpRightExit className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </Box>
    );
};

export default Health;
