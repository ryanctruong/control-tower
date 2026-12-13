SELECT
    COUNT(*) AS emails_seen,
    COUNT(*) FILTER (WHERE status = 'completed') AS completed,
    COUNT(*) FILTER (WHERE status <> 'completed') AS unfinished,
    COUNT(*) FILTER (WHERE sheet_updated_at IS NOT NULL) AS sheets_updated
FROM ghostbuster.email_processing
WHERE created_at >= now() - interval '24 hours';