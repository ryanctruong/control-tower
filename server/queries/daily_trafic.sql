WITH daily AS (
    SELECT
        (pv.viewed_at AT TIME ZONE 'America/Chicago')::date AS day,
        s.visitor_id,
        pv.session_id
    FROM public.page_views AS pv
    JOIN public.visit_sessions AS s USING (session_id)
)
SELECT
    day,
    COUNT(DISTINCT visitor_id) AS unique_visitors,
    COUNT(DISTINCT session_id) AS active_sessions,
    COUNT(*) AS page_views,
    ROUND(
        COUNT(*)::numeric / COUNT(DISTINCT session_id),
        2
    ) AS pages_per_session
FROM daily
GROUP BY day
ORDER BY day DESC;