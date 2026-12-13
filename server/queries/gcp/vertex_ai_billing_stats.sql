WITH bounds AS (
    SELECT CURRENT_TIMESTAMP() AS period_end
),
line_costs AS (
    SELECT
        currency,
        usage_start_time >= TIMESTAMP_SUB(b.period_end, INTERVAL 30 DAY)
            AND usage_start_time < b.period_end AS is_last_30,
        usage_start_time >= TIMESTAMP_SUB(b.period_end, INTERVAL 60 DAY)
            AND usage_start_time < TIMESTAMP_SUB(b.period_end, INTERVAL 30 DAY) AS is_previous_30,
        CAST(cost AS NUMERIC) + COALESCE((
            SELECT SUM(CAST(c.amount AS NUMERIC))
            FROM UNNEST(credits) AS c
        ), 0) AS line_net_cost
    FROM `{table_id}`
    CROSS JOIN bounds AS b
    WHERE project.id = @project_id
        AND service.description = 'Vertex AI'
        AND usage_start_time >= TIMESTAMP_SUB(b.period_end, INTERVAL 60 DAY)
        AND usage_start_time < b.period_end
)
SELECT
    IF(
        COUNT(DISTINCT currency) > 1,
        ERROR('Cannot sum costs in multiple currencies'),
        COALESCE(SUM(line_net_cost), 0)
    ) AS vertex_ai_net_cost,
    IF(
        COUNT(DISTINCT IF(is_last_30, currency, NULL)) > 1,
        ERROR('Cannot sum costs in multiple currencies'),
        COALESCE(SUM(IF(is_last_30, line_net_cost, 0)), 0)
    ) AS vertex_ai_net_cost_last_30,
    IF(
        COUNT(DISTINCT IF(is_previous_30, currency, NULL)) > 1,
        ERROR('Cannot sum costs in multiple currencies'),
        COALESCE(SUM(IF(is_previous_30, line_net_cost, 0)), 0)
    ) AS vertex_ai_net_cost_previous_30
FROM line_costs
