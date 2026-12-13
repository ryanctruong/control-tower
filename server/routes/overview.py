from fastapi import APIRouter

import config
import src.utils.db as db
import src.utils.cloud_run_health as cloud_run_health

overview_router = APIRouter()

@overview_router.get("/overview")
def overview():
    data = {}
    conn = db.get_connection()

    queries = {
        "pweb": (
            lambda folder, filename: db.get_sql_data(conn, folder, filename),
            ["contact_stats.sql", "daily_stats.sql", "page_stats.sql", "session_stats.sql", "visitor_stats.sql"],
        ),
        "gcp": (
            db.get_gcp_data,
            ["ai_stats.sql", "billing_stats.sql", "vertex_ai_billing_stats.sql"],
        ),
    }

    for folder, (run_query, filenames) in queries.items():
        for filename in filenames:
            data.update(run_query(folder, filename))

    conn.close()
    data.update(cloud_run_health.get_cloud_run_health(config.GCP_PROJECT_ID, config.GCP_CLOUD_RUN_REGIONS))
    
    return data
