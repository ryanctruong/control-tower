import Box from "../../../components/Box";
import { Layers, SquareArrowUpRightExit } from "lucide-react";

const services = [
    { label: "P-Web", healthy: false, href: "#" },
    { label: "C-Tower", healthy: true, href: "#" },
    { label: "Ghostbuster", healthy: true, href: "#" }
];

const Health = () => {
    return (
        <Box label="Health Overview" icon={Layers} className="p-4 sm:px-5">
            <ul className="mt-2 divide-y divide-foam-green/70 text-sm text-stone-600">
                {services.map(({ label, healthy, href }) => (
                    <li key={label} className="flex min-w-0 items-center justify-between gap-3 py-1">
                        <div className="flex min-w-0 items-center gap-2">
                            <span
                                className={`h-2.5 w-2.5 shrink-0 rounded-full ${healthy ? "bg-forest-green" : "bg-red"}`}
                                aria-hidden="true"
                            />
                            <span className="min-w-0 wrap-break-word">
                                {label}
                                <span className="sr-only">: {healthy ? "Healthy" : "Unhealthy"}</span>
                            </span>
                        </div>
                        <a
                            href={href}
                            aria-label={`Open ${label}`}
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
