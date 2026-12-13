WITH bounds AS (
    SELECT
        CURRENT_TIMESTAMP() AS period_end,
        TIMESTAMP(DATE_TRUNC(CURRENT_DATE('America/Chicago'), MONTH), 'America/Chicago')
            AS current_month_start,
        TIMESTAMP(
            DATE_SUB(DATE_TRUNC(CURRENT_DATE('America/Chicago'), MONTH), INTERVAL 1 MONTH),
            'America/Chicago'
        ) AS previous_month_start
),
line_costs AS (
    SELECT
        DATE(usage_start_time, 'America/Chicago') AS usage_date,
        currency,
        usage_start_time >= b.current_month_start
            AND usage_start_time < b.period_end AS is_current_month,
        usage_start_time >= b.previous_month_start
            AND usage_start_time < b.current_month_start AS is_previous_month,
        CAST(cost AS NUMERIC) + COALESCE((
            SELECT SUM(CAST(c.amount AS NUMERIC))
            FROM UNNEST(credits) AS c
        ), 0) AS line_net_cost
    FROM `{table_id}`
    CROSS JOIN bounds AS b
    WHERE project.id = @project_id
        AND service.description = 'Vertex AI'
        AND usage_start_time >= b.previous_month_start
        AND usage_start_time < b.period_end
),
month_periods AS (
    SELECT
        DATE(current_month_start, 'America/Chicago') AS month_start,
        DATE(period_end, 'America/Chicago') AS month_end
    FROM bounds
    UNION ALL
    SELECT
        DATE(previous_month_start, 'America/Chicago'),
        DATE_SUB(DATE(current_month_start, 'America/Chicago'), INTERVAL 1 DAY)
    FROM bounds
),
weeks AS (
    SELECT
        month_start,
        GREATEST(week, month_start) AS week_start,
        LEAST(DATE_ADD(week, INTERVAL 6 DAY), month_end) AS week_end
    FROM month_periods
    CROSS JOIN UNNEST(GENERATE_DATE_ARRAY(
        DATE_TRUNC(month_start, WEEK(MONDAY)), month_end, INTERVAL 1 WEEK
    )) AS week
),
weekly_costs AS (
    SELECT
        w.month_start,
        w.week_start,
        w.week_end,
        IF(
            COUNT(DISTINCT l.currency) > 1,
            ERROR('Cannot sum costs in multiple currencies'),
            COALESCE(SUM(l.line_net_cost), 0)
        ) AS net_cost
    FROM weeks AS w
    LEFT JOIN line_costs AS l
        ON l.usage_date BETWEEN w.week_start AND w.week_end
    GROUP BY w.month_start, w.week_start, w.week_end
)
SELECT
    IF(
        COUNT(DISTINCT currency) > 1,
        ERROR('Cannot sum costs in multiple currencies'),
        COALESCE(SUM(line_net_cost), 0)
    ) AS vertex_ai_net_cost,
    STRUCT(
        IF(
            COUNT(DISTINCT IF(is_current_month, currency, NULL)) > 1,
            ERROR('Cannot sum costs in multiple currencies'),
            COALESCE(SUM(IF(is_current_month, line_net_cost, 0)), 0)
        ) AS total,
        ARRAY(
            SELECT AS STRUCT week_start, week_end, net_cost
            FROM weekly_costs
            WHERE month_start = (SELECT DATE(current_month_start, 'America/Chicago') FROM bounds)
            ORDER BY week_start
        ) AS weekly
    ) AS vertex_ai_net_cost_current_month,
    STRUCT(
        IF(
            COUNT(DISTINCT IF(is_previous_month, currency, NULL)) > 1,
            ERROR('Cannot sum costs in multiple currencies'),
            COALESCE(SUM(IF(is_previous_month, line_net_cost, 0)), 0)
        ) AS total,
        ARRAY(
            SELECT AS STRUCT week_start, week_end, net_cost
            FROM weekly_costs
            WHERE month_start = (SELECT DATE(previous_month_start, 'America/Chicago') FROM bounds)
            ORDER BY week_start
        ) AS weekly
    ) AS vertex_ai_net_cost_previous_month
FROM line_costs
