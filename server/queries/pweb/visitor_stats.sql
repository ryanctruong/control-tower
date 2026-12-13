WITH
    bounds AS (
        SELECT
            NOW () AS period_end,
            NOW () - INTERVAL '30 days' AS current_start,
            NOW () - INTERVAL '60 days' AS previous_start
    )
SELECT
    COUNT(*) AS total_unique_visits,
    COUNT(*) FILTER (
        WHERE
            first_seen_at >= b.current_start
            AND first_seen_at < b.period_end
    ) AS unique_visits_last_30,
    COUNT(*) FILTER (
        WHERE
            first_seen_at >= b.previous_start
            AND first_seen_at < b.current_start
    ) AS unique_visits_previous_30
FROM
    public.site_visitors
    CROSS JOIN bounds b