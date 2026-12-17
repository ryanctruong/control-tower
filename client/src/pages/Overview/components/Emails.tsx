import { AlertCircle, Building2, CheckCheck, Ghost, Mail, MailOpen, SkipForward } from "lucide-react";
import Box from "../../../components/Box";
import LoadingIndicator from "../../../components/LoadingIndicator";
import Pill from "../../../components/Pill";
import type { OverviewProps } from "../../../data/overview";
import { calculateChange } from "../../../utils/calculateChange";

const timeAgo = (timestamp: string | null | undefined) => {
    if (!timestamp) return null;
    const elapsed = Date.now() - new Date(timestamp).getTime();
    if (!Number.isFinite(elapsed)) return null;
    const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
    const seconds = Math.max(0, Math.floor(elapsed / 1000));
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return formatter.format(-Math.floor(seconds / 60), "minute");
    if (seconds < 86400) return formatter.format(-Math.floor(seconds / 3600), "hour");
    return formatter.format(-Math.floor(seconds / 86400), "day");
};

const Emails = ({ data, sections }: OverviewProps) => {
    const metrics = [
        { label: "Total emails", icon: Mail, current: data.total_emails_today, previous: data.total_emails_yesterday },
        { label: "Company matches", icon: Building2, current: data.total_company_match_today, previous: data.total_company_match_yesterday },
        { label: "True classifications", icon: CheckCheck, current: data.total_true_classification_today, previous: data.total_true_classification_yesterday },
        { label: "Unmatched classifications", icon: AlertCircle, current: data.total_unmatched_classification_today, previous: data.total_unmatched_classification_yesterday },
        { label: "Skipped emails", icon: SkipForward, current: data.total_skipped_today, previous: data.total_skipped_yesterday },
    ];
    const activities = [
        { label: "Last sender", detail: data.last_sender ?? "No sender yet", timestamp: data.last_updated_at, icon: MailOpen },
        { label: "Last classified", detail: [data.last_classified_sender, data.last_classification].filter(Boolean).join(" · ") || "No classification yet", timestamp: data.last_classified_updated_at, icon: CheckCheck },
    ];

    return (
        <Box label="Emails Classified" icon={Ghost} className="min-h-0 p-4 sm:px-5" contentClassName="overview-card-content">
            <ul className="mt-2 divide-y divide-foam-green/70 text-sm text-stone-600">
                {metrics.map(({ label, icon: Icon, current, previous }) => (
                    <li key={label} className="flex min-w-0 items-center justify-between gap-3 py-2">
                        <div className="flex min-w-0 items-center gap-2">
                            <Icon className="h-4 w-4 shrink-0 text-forest-green" aria-hidden="true" />
                            <span>{label}</span>
                        </div>
                        {sections.ghostbuster_totals === "loading" ? <LoadingIndicator /> : sections.ghostbuster_totals === "error" ? (
                            <span className="text-xs text-stone-500">Unavailable</span>
                        ) : (
                            <div className="flex shrink-0 items-center gap-2">
                                <span className="font-medium text-forest-green tabular-nums">{current?.toLocaleString() ?? "Unavailable"}</span>
                                <Pill change={calculateChange(current ?? null, previous ?? null)} />
                            </div>
                        )}
                    </li>
                ))}
                {activities.map(({ label, detail, timestamp, icon: Icon }) => (
                    <li key={label} className="flex min-w-0 items-start justify-between gap-3 py-2">
                        <div className="flex min-w-0 items-start gap-2">
                            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-forest-green" aria-hidden="true" />
                            <div className="min-w-0 wrap-break-word">
                                <p className="font-medium text-stone-700">{label}</p>
                                {sections.ghostbuster_latest === "loading" ? <LoadingIndicator /> : (
                                    <p className="text-xs text-stone-500">{sections.ghostbuster_latest === "error" ? "Unavailable" : detail}</p>
                                )}
                            </div>
                        </div>
                        {sections.ghostbuster_latest === "success" && timeAgo(timestamp) && (
                            <time dateTime={timestamp ?? undefined} title={`Last updated: ${new Date(timestamp!).toLocaleString()}`} className="shrink-0 text-xs text-stone-500 tabular-nums">
                                {timeAgo(timestamp)}
                            </time>
                        )}
                    </li>
                ))}
            </ul>
        </Box>
    );
};

export default Emails;
