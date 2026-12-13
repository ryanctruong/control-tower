from fastapi import APIRouter

import config
import src.utils.db as db
import src.utils.cloud_run_health as cloud_run_health

overview_router = APIRouter()

@overview_router.get("/overview/pweb-traffic")
def overview_traffic():
    conn = db.get_connection()
    data = {}

    queries = ["contact_stats.sql", "daily_stats.sql", "page_stats.sql", "session_stats.sql", "visitor_stats.sql"]

    for query in queries:
        data.update(db.get_sql_data(conn, "pweb", query))

    conn.close()

    return data

@overview_router.get("/overview/gcp-stats")
def overview_gcp_stats():
    data = {}

    queries = ["ai_stats.sql", "billing_stats.sql"]

    for query in queries:
        data.update(db.get_gcp_data("gcp", query))

    data.update(cloud_run_health.get_cloud_run_health(config.GCP_PROJECT_ID, config.GCP_CLOUD_RUN_REGIONS))

    return data
