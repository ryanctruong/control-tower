WITH
    latest_email AS (
        SELECT
            metadata -> 'email' ->> 'sender' AS last_sender,
            updated_at as last_updated_at
        FROM
            ghostbuster.email_processing
        WHERE
            skip IS null
        ORDER BY
            updated_at DESC
        LIMIT
            1
    ),
    lastest_classified AS (
        SELECT
            match_result ->> 'company_name' AS last_classified_sender,
            classification_result ->> 'classification' AS last_classification,
            updated_at as last_classified_updated_at
        FROM
            ghostbuster.email_processing
        WHERE
            sheet_updated_at IS NOT NULL
        ORDER BY
            updated_at DESC
        LIMIT
            1
    )
SELECT
    latest_email.*,
    lastest_classified.*
FROM
    (SELECT 1) AS seed
    LEFT JOIN latest_email ON TRUE
    LEFT JOIN lastest_classified ON TRUE;
