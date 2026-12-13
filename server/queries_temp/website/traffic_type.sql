SELECT
    COALESCE(referrer_hostname, '(direct / unknown)') AS referrer,
    COUNT(*) AS sessions,
    COUNT(DISTINCT visitor_id) AS unique_visitors
FROM public.visit_sessions
GROUP BY referrer_hostname
ORDER BY sessions DESC;