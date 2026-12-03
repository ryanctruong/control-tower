from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from google.cloud import bigquery
from src.utils.print_table import print_table

def run_queries(project_id):
    dataset_id = f"{project_id}.billing_export"
    invoice_month = datetime.now(ZoneInfo("America/Chicago")).strftime("%Y%m")
    client = bigquery.Client(project=project_id)

    table = next(
        table for table in client.list_tables(dataset_id)
        if table.table_id.startswith("gcp_billing_export_v1_")
    )
    table_id = f"{dataset_id}.{table.table_id}"
    server_dir = Path(__file__).resolve().parent.parent

    with open(server_dir / "queries" / "gcp_costs_by_service.sql") as file:
        query = file.read().format(table_id=table_id)

    job_config = bigquery.QueryJobConfig(query_parameters=[
        bigquery.ScalarQueryParameter("project_id", "STRING", project_id),
        bigquery.ScalarQueryParameter("invoice_month", "STRING", invoice_month),
    ])

    rows = list(client.query(query, job_config=job_config).result())
    
    print_table(
        "GCP costs by service",
        ["service", "currency", "cost_before_credits", "credits", "net_cost"],
        [
            (row.service, row.currency, f"{row.cost_before_credits:.2f}",
             f"{row.credits:.2f}", f"{row.net_cost:.2f}")
            for row in rows
        ],
    )
    print("Exported costs can be delayed and may change as billing data arrives.")
