WITH bounds AS (
    SELECT CURRENT_TIMESTAMP() AS period_end
)
SELECT
    COUNT(*) AS llm_calls_total,
    COUNTIF(timestamp >= TIMESTAMP_SUB(b.period_end, INTERVAL 30 DAY))
        AS llm_calls_last_30,
    COUNTIF(timestamp >= TIMESTAMP_SUB(b.period_end, INTERVAL 60 DAY)
        AND timestamp < TIMESTAMP_SUB(b.period_end, INTERVAL 30 DAY))
        AS llm_calls_previous_30
FROM `{inference_logs_view}`
CROSS JOIN bounds AS b
WHERE log_id = 'aiplatform.googleapis.com/inference_request'
    AND JSON_VALUE(resource.labels.resource_container) = @project_id
    AND JSON_VALUE(resource.labels.publisher) = 'google'
    AND STARTS_WITH(JSON_VALUE(resource.labels.model_user_id), 'gemini-')
    AND JSON_VALUE(json_payload.method) IN (
        'GENERATE_CONTENT', 'STREAM_GENERATE_CONTENT'
    )
    AND timestamp < b.period_end
