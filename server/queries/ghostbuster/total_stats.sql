WITH
    bounds AS (
        SELECT
            NOW() AS period_end,
            DATE_TRUNC('day', NOW() AT TIME ZONE 'America/Chicago')
                AT TIME ZONE 'America/Chicago' AS today_start,
            (DATE_TRUNC('day', NOW() AT TIME ZONE 'America/Chicago') - INTERVAL '1 day')
                AT TIME ZONE 'America/Chicago' AS yesterday_start
    )
SELECT
    COUNT(*) FILTER (
        WHERE
            skip IS NOT NULL
    ) AS total_skipped,
    COUNT(*) FILTER (
        WHERE
            skip IS NOT NULL
            AND updated_at >= b.today_start
            AND updated_at < b.period_end
    ) AS total_skipped_today,
    COUNT(*) FILTER (
        WHERE
            skip IS NOT NULL
            AND updated_at >= b.yesterday_start
            AND updated_at < b.today_start
    ) AS total_skipped_yesterday,
    COUNT(*) FILTER (
        WHERE
            skip IS NULL
    ) AS total_emails,
    COUNT(*) FILTER (
        WHERE
            skip IS NULL
            AND updated_at >= b.today_start
            AND updated_at < b.period_end
    ) AS total_emails_today,
    COUNT(*) FILTER (
        WHERE
            skip IS NULL
            AND updated_at >= b.yesterday_start
            AND updated_at < b.today_start
    ) AS total_emails_yesterday,
    COUNT(*) FILTER (
        WHERE
            match_result ->> 'match_status' = 'matched'
    ) AS total_company_match,
    COUNT(*) FILTER (
        WHERE
            match_result ->> 'match_status' = 'matched'
            AND updated_at >= b.today_start
            AND updated_at < b.period_end
    ) AS total_company_match_today,
    COUNT(*) FILTER (
        WHERE
            match_result ->> 'match_status' = 'matched'
            AND updated_at >= b.yesterday_start
            AND updated_at < b.today_start
    ) AS total_company_match_yesterday,
    COUNT(*) FILTER (
        WHERE
            sheet_updated_at IS NOT NULL
    ) AS total_true_classification,
    COUNT(*) FILTER (
        WHERE
            sheet_updated_at IS NOT NULL
            AND updated_at >= b.today_start
            AND updated_at < b.period_end
    ) AS total_true_classification_today,
    COUNT(*) FILTER (
        WHERE
            sheet_updated_at IS NOT NULL
            AND updated_at >= b.yesterday_start
            AND updated_at < b.today_start
    ) AS total_true_classification_yesterday,
    COUNT(*) FILTER (
        WHERE
            classification_result ->> 'classification' != 'N/A'
            AND sheet_updated_at IS NULL
            AND match_result ->> 'match_status' = 'no_match'
    ) AS total_unmatched_classification,
    COUNT(*) FILTER (
        WHERE
            classification_result ->> 'classification' != 'N/A'
            AND sheet_updated_at IS NULL
            AND match_result ->> 'match_status' = 'no_match'
            AND updated_at >= b.today_start
            AND updated_at < b.period_end
    ) AS total_unmatched_classification_today,
    COUNT(*) FILTER (
        WHERE
            classification_result ->> 'classification' != 'N/A'
            AND sheet_updated_at IS NULL
            AND match_result ->> 'match_status' = 'no_match'
            AND updated_at >= b.yesterday_start
            AND updated_at < b.today_start
    ) AS total_unmatched_classification_yesterday
FROM
    ghostbuster.email_processing
    CROSS JOIN bounds b;
