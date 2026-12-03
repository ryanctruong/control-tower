WITH daily_sessions AS (
    SELECT
        (pv.viewed_at AT TIME ZONE 'America/Chicago')::date AS day,
        s.visitor_id,
        s.session_id,
        EXTRACT(EPOCH FROM (s.last_seen_at - s.started_at))
            AS duration_seconds,
        COUNT(*) AS page_views
    FROM public.page_views AS pv
    JOIN public.visit_sessions AS s USING (session_id)
    GROUP BY 1, s.visitor_id, s.session_id,
             s.started_at, s.last_seen_at
)
SELECT
    day,
    COUNT(DISTINCT visitor_id) AS unique_visitors,
    COUNT(*) AS active_sessions,
    SUM(page_views) AS page_views,
    ROUND(
        SUM(page_views)::numeric / COUNT(*),
        2
    ) AS pages_per_session,
    ROUND(
        AVG(duration_seconds),
        2
    ) AS avg_session_duration_seconds
FROM daily_sessions
GROUP BY day
ORDER BY day DESC;