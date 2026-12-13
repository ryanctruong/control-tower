from pathlib import Path
import psycopg

from src.utils.print_table import print_table
import src.utils.db as db

def run_queries():
    server_dir = Path(__file__).resolve().parent.parent

    with db.get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT version();")
            db_version = cur.fetchone()[0]
            print(f"Connected to: {db_version}")

            queries = [
                ("Daily Ghostbuster Stats", "ghostbuster/daily_pubsub.sql"),
            ]

            for title, filename in queries:
                with open(server_dir / "queries_temp" / filename) as file:
                    cur.execute(file.read())

                print_table(
                    title,
                    [column.name for column in cur.description],
                    cur.fetchall(),
                )
