WITH
    bounds AS (
        SELECT
            NOW () AS period_end,
            NOW () - INTERVAL '30 days' AS current_start,
            NOW () - INTERVAL '60 days' AS previous_start
    )
SELECT
    COUNT(*) AS total_sessions,
    COUNT(*) FILTER (
        WHERE
            started_at >= b.current_start
            AND started_at < b.period_end
    ) AS sessions_last_30,
    COUNT(*) FILTER (
        WHERE
            started_at >= b.previous_start
            AND started_at < b.current_start
    ) AS sessions_previous_30,
    COUNT(DISTINCT visitor_id) AS active_visitors,
    COUNT(DISTINCT visitor_id) FILTER (
        WHERE
            started_at >= b.current_start
            AND started_at < b.period_end
    ) AS active_visitors_last_30,
    COUNT(DISTINCT visitor_id) FILTER (
        WHERE
            started_at >= b.previous_start
            AND started_at < b.current_start
    ) AS active_visitors_previous_30,
    ROUND(
        AVG(
            EXTRACT(
                EPOCH
                FROM
                    (last_seen_at - started_at)
            )
        ),
        2
    ) AS avg_session_length_seconds,
    ROUND(
        AVG(
            EXTRACT(
                EPOCH
                FROM
                    (last_seen_at - started_at)
            )
        ) FILTER (
            WHERE
                started_at >= b.current_start
                AND started_at < b.period_end
        ),
        2
    ) AS avg_session_length_seconds_last_30,
    ROUND(
        AVG(
            EXTRACT(
                EPOCH
                FROM
                    (last_seen_at - started_at)
            )
        ) FILTER (
            WHERE
                started_at >= b.previous_start
                AND started_at < b.current_start
        ),
        2
    ) AS avg_session_length_seconds_previous_30
FROM
    public.visit_sessions
    CROSS JOIN bounds b