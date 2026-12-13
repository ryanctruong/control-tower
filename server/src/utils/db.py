from datetime import datetime
from zoneinfo import ZoneInfo
from pathlib import Path
from google.cloud import bigquery
import psycopg
import config

def get_connection():
    return psycopg.connect(config.DATABASE_URL)

def get_sql_data(conn, path, query):
    with conn.cursor() as cur:
        query_path = Path(__file__).resolve().parents[2] / "queries" / path / query
        with open(query_path) as file:
            cur.execute(file.read())

        columns = [column.name for column in cur.description]
        return dict(zip(columns, cur.fetchone()))

def serialize_bigquery_value(value):
    if isinstance(value, bigquery.table.Row):
        return {key: serialize_bigquery_value(value[key]) for key in value.keys()}
    if isinstance(value, list):
        return [serialize_bigquery_value(item) for item in value]
    return value


def get_gcp_data(path, query):
    dataset_id = f"{config.GCP_PROJECT_ID}.billing_export"
    invoice_month = datetime.now(ZoneInfo("America/Chicago")).strftime("%Y%m")
    client = bigquery.Client(project=config.GCP_PROJECT_ID)

    table_id = f"{dataset_id}.{config.GCP_BILLING_TABLE}"

    query_path = Path(__file__).resolve().parents[2] / "queries" / path / query
    with open(query_path) as file:
        query_string = file.read()

    query_string = query_string.replace("{table_id}", table_id)
    if "{inference_logs_view}" in query_string:
        if not config.GCP_INFERENCE_LOGS_VIEW:
            raise ValueError(
                "Set GCP_INFERENCE_LOGS_VIEW to the BigQuery-linked inference "
                "log view (project.dataset._AllLogs) before querying GCP stats."
            )
        query_string = query_string.replace(
            "{inference_logs_view}", config.GCP_INFERENCE_LOGS_VIEW
        )

    job = client.query(query_string, job_config=bigquery.QueryJobConfig(
        query_parameters=[
            bigquery.ScalarQueryParameter("project_id", "STRING", config.GCP_PROJECT_ID),
            bigquery.ScalarQueryParameter("invoice_month", "STRING", invoice_month)
        ]
    ))
    result = job.result()
    return serialize_bigquery_value(next(result))
