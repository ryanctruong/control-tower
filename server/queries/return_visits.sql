WITH visitor_sessions AS (
    SELECT
        v.visitor_id,
        COUNT(s.session_id) AS sessions
    FROM public.site_visitors AS v
    LEFT JOIN public.visit_sessions AS s USING (visitor_id)
    GROUP BY v.visitor_id
)
SELECT
    sessions AS sessions_per_visitor,
    COUNT(*) AS unique_visitors
FROM visitor_sessions
GROUP BY sessions
ORDER BY sessions;