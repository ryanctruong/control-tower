import Box from "../../../components/Box";
import { Activity as ActivityIcon, GitMerge, UsersRound } from "lucide-react";

const activities = [
    { label: "Merged PR #42", subLabel: "metric-dashboard", time: "1 hr ago", icon: GitMerge },
    { label: "12 unique viewers", subLabel: "Personal Website", time: "1 hr ago", icon: UsersRound }
];

const Activity = () => {
    return (
        <Box label="Recent Activity" icon={ActivityIcon} className="min-h-0 p-4 sm:px-5" contentClassName="overview-card-content">
            <ul className="mt-2 divide-y divide-foam-green/70 text-sm text-stone-600">
                {activities.map(({ label, subLabel, time, icon: Icon }) => (
                    <li key={label} className="flex min-w-0 items-start justify-between gap-3 py-2">
                        <div className="flex min-w-0 items-start gap-2">
                            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-forest-green" aria-hidden="true" />
                            <div className="min-w-0 wrap-break-word">
                                <p className="font-medium text-stone-700">{label}</p>
                                <p className="text-xs text-stone-500">{subLabel}</p>
                            </div>
                        </div>
                        <span className="shrink-0 text-xs text-stone-500 tabular-nums">{time}</span>
                    </li>
                ))}
            </ul>
        </Box>
    );
};

export default Activity;