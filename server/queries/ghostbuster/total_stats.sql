WITH
    bounds AS (
        SELECT
            NOW() AS period_end,
            NOW() - INTERVAL '30 days' AS current_start,
            NOW() - INTERVAL '60 days' AS previous_start
    )
SELECT
    COUNT(*) FILTER (
        WHERE
            skip IS NOT NULL
    ) AS total_skipped,
    COUNT(*) FILTER (
        WHERE
            skip IS NOT NULL
            AND updated_at >= b.current_start
            AND updated_at < b.period_end
    ) AS total_skipped_last_30,
    COUNT(*) FILTER (
        WHERE
            skip IS NOT NULL
            AND updated_at >= b.previous_start
            AND updated_at < b.current_start
    ) AS total_skipped_previous_30,
    COUNT(*) FILTER (
        WHERE
            skip IS NULL
    ) AS total_emails,
    COUNT(*) FILTER (
        WHERE
            skip IS NULL
            AND updated_at >= b.current_start
            AND updated_at < b.period_end
    ) AS total_emails_last_30,
    COUNT(*) FILTER (
        WHERE
            skip IS NULL
            AND updated_at >= b.previous_start
            AND updated_at < b.current_start
    ) AS total_emails_previous_30,
    COUNT(*) FILTER (
        WHERE
            classification_result IS NOT NULL
    ) AS total_company_match,
    COUNT(*) FILTER (
        WHERE
            classification_result IS NOT NULL
            AND updated_at >= b.current_start
            AND updated_at < b.period_end
    ) AS total_company_match_last_30,
    COUNT(*) FILTER (
        WHERE
            classification_result IS NOT NULL
            AND updated_at >= b.previous_start
            AND updated_at < b.current_start
    ) AS total_company_match_previous_30,
    COUNT(*) FILTER (
        WHERE
            sheet_updated_at IS NOT NULL
    ) AS total_true_classification,
    COUNT(*) FILTER (
        WHERE
            sheet_updated_at IS NOT NULL
            AND updated_at >= b.current_start
            AND updated_at < b.period_end
    ) AS total_true_classification_last_30,
    COUNT(*) FILTER (
        WHERE
            sheet_updated_at IS NOT NULL
            AND updated_at >= b.previous_start
            AND updated_at < b.current_start
    ) AS total_true_classification_previous_30
FROM
    ghostbuster.email_processing
    CROSS JOIN bounds b;
