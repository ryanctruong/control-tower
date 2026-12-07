WITH service_costs AS (
    SELECT
        COALESCE(service.description, '(Unspecified)') AS service,
        currency,
        SUM(CAST(cost AS NUMERIC)) AS cost_before_credits,
        SUM(IFNULL((
            SELECT SUM(CAST(c.amount AS NUMERIC))
            FROM UNNEST(credits) AS c
        ), 0)) AS credits
    FROM `{table_id}`
    WHERE project.id = @project_id
        AND invoice.month = @invoice_month
    GROUP BY service, currency
)
SELECT
    service,
    currency,
    cost_before_credits,
    credits,
    cost_before_credits + credits AS net_cost
FROM service_costs
ORDER BY net_cost DESC
