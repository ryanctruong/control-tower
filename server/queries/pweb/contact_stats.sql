WITH
    bounds AS (
        SELECT
            NOW () AS period_end,
            NOW () - INTERVAL '30 days' AS current_start,
            NOW () - INTERVAL '60 days' AS previous_start
    )
SELECT
    COUNT(*) AS total_contact_submissions,
    COUNT(*) FILTER (
        WHERE
            created_at >= b.current_start
            AND created_at < b.period_end
    ) AS contact_submissions_last_30,
    COUNT(*) FILTER (
        WHERE
            created_at >= b.previous_start
            AND created_at < b.current_start
    ) AS contact_submissions_previous_30
FROM
    public.contact_submissions
    CROSS JOIN bounds b