SELECT
    ROUND(
        AVG(EXTRACT(EPOCH FROM (last_seen_at - started_at))),
        2
    ) AS average_session_duration_seconds
FROM public.visit_sessions;