export type CloudRunService = {
    name: string;
    region: string;
    url: string | null;
    healthy: boolean | null;
    state: string;
    reconciling: boolean;
    message: string | null;
    last_transition_time: string | null;
};

export type ServiceCost = {
    service: string;
    net_cost: number;
};

export type WeeklyCost = {
    week_start: string;
    week_end: string;
    net_cost: number;
};

export type MonthlyCost = {
    total: number;
    services: ServiceCost[];
    weekly: WeeklyCost[];
};

export type OverviewMetrics = {
    total_skipped: number;
    total_skipped_today: number;
    total_skipped_yesterday: number;
    total_emails: number;
    total_emails_today: number;
    total_emails_yesterday: number;
    total_company_match: number;
    total_company_match_today: number;
    total_company_match_yesterday: number;
    total_true_classification: number;
    total_true_classification_today: number;
    total_true_classification_yesterday: number;
    total_unmatched_classification: number;
    total_unmatched_classification_today: number;
    total_unmatched_classification_yesterday: number;
    last_sender: string | null;
    last_updated_at: string | null;
    last_classified_sender: string | null;
    last_classification: string | null;
    last_classified_updated_at: string | null;
    visitors_today: number;
    visitors_yesterday: number;
    visitors_day_before_yesterday: number;
    total_unique_visits: number;
    unique_visits_last_30: number;
    unique_visits_previous_30: number;
    home_page_views: number;
    home_page_views_last_30: number;
    home_page_views_previous_30: number;
    changelog_page_views: number;
    changelog_page_views_last_30: number;
    changelog_page_views_previous_30: number;
    article_page_views: number;
    article_page_views_last_30: number;
    article_page_views_previous_30: number;
    total_sessions: number;
    sessions_last_30: number;
    sessions_previous_30: number;
    active_visitors: number;
    active_visitors_last_30: number;
    active_visitors_previous_30: number;
    avg_session_length_seconds: number | null;
    avg_session_length_seconds_last_30: number | null;
    avg_session_length_seconds_previous_30: number | null;
    total_contact_submissions: number;
    contact_submissions_last_30: number;
    contact_submissions_previous_30: number;
    llm_calls_total: number;
    llm_calls_last_30: number;
    llm_calls_previous_30: number;
    net_cost: number;
    net_cost_current_month: MonthlyCost;
    net_cost_previous_month: number;
    vertex_ai_net_cost: number;
    vertex_ai_net_cost_current_month: MonthlyCost;
    vertex_ai_net_cost_previous_month: number;
    cloud_run_services: CloudRunService[];
};

export const overviewSections = ["contact", "daily", "pages", "sessions", "visitors", "ghostbuster_totals", "ghostbuster_latest", "ai_usage", "billing", "vertex_billing", "cloud_run_health"] as const;
export type OverviewSection = typeof overviewSections[number];
export type SectionStatus = "loading" | "success" | "error";
export type OverviewState = {
    data: Partial<OverviewMetrics>;
    sections: Record<OverviewSection, SectionStatus>;
};
export const initialOverviewState = (): OverviewState => ({
    data: {},
    sections: Object.fromEntries(overviewSections.map(section => [section, "loading"])) as OverviewState["sections"],
});
export type OverviewProps = OverviewState;
