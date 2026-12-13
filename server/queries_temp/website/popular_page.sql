SELECT
    pv.page_path,
    COUNT(*) AS page_views,
    COUNT(DISTINCT s.visitor_id) AS unique_visitors
FROM public.page_views AS pv
JOIN public.visit_sessions AS s USING (session_id)
GROUP BY pv.page_path
ORDER BY page_views DESC;