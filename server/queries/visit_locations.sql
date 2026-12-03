SELECT
    COALESCE(country_code, 'Unknown') AS country,
    COALESCE(region_name, 'Unknown') AS region,
    COUNT(DISTINCT visitor_id) AS unique_visitors,
    COUNT(*) AS sessions
FROM public.visit_sessions
GROUP BY country_code, region_name
ORDER BY unique_visitors DESC;