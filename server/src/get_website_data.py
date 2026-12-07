from pathlib import Path
import psycopg

from src.utils.print_table import print_table

def run_queries(conn_string):
    server_dir = Path(__file__).resolve().parent.parent

    with psycopg.connect(conn_string) as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT version();")
            db_version = cur.fetchone()[0]
            print(f"Connected to: {db_version}")

            queries = [
                ("Total site visits", "total_site_visits.sql"),
                ("Popular pages", "popular_page.sql"),
                ("Daily traffic", "daily_trafic.sql"),
                ("Traffic sources", "traffic_type.sql"),
                ("Visit locations", "visit_locations.sql"),
            ]

            for title, filename in queries:
                with open(server_dir / "queries" / "website" / filename) as file:
                    cur.execute(file.read())

                print_table(
                    title,
                    [column.name for column in cur.description],
                    cur.fetchall(),
                )
