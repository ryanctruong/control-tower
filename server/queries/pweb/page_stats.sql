WITH
    bounds AS (
        SELECT
            NOW () AS period_end,
            NOW () - INTERVAL '30 days' AS current_start,
            NOW () - INTERVAL '60 days' AS previous_start
    )
SELECT
    COUNT(*) FILTER (
        WHERE
            page_path = '/'
    ) AS home_page_views,
    COUNT(*) FILTER (
        WHERE
            page_path = '/'
            AND viewed_at >= b.current_start
            AND viewed_at < b.period_end
    ) AS home_page_views_last_30,
    COUNT(*) FILTER (
        WHERE
            page_path = '/'
            AND viewed_at >= b.previous_start
            AND viewed_at < b.current_start
    ) AS home_page_views_previous_30,
    COUNT(*) FILTER (
        WHERE
            page_path = '/change-log'
    ) AS changelog_page_views,
    COUNT(*) FILTER (
        WHERE
            page_path = '/change-log'
            AND viewed_at >= b.current_start
            AND viewed_at < b.period_end
    ) AS changelog_page_views_last_30,
    COUNT(*) FILTER (
        WHERE
            page_path = '/change-log'
            AND viewed_at >= b.previous_start
            AND viewed_at < b.current_start
    ) AS changelog_page_views_previous_30,
    COUNT(*) FILTER (
        WHERE
            page_path = '/articles'
    ) AS article_page_views,
    COUNT(*) FILTER (
        WHERE
            page_path = '/articles'
            AND viewed_at >= b.current_start
            AND viewed_at < b.period_end
    ) AS article_page_views_last_30,
    COUNT(*) FILTER (
        WHERE
            page_path = '/articles'
            AND viewed_at >= b.previous_start
            AND viewed_at < b.current_start
    ) AS article_page_views_previous_30
FROM
    public.page_views
    CROSS JOIN bounds b
WHERE
    page_path IN ('/', '/change-log', '/articles')