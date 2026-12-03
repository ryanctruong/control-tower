import os
from pathlib import Path
from dotenv import load_dotenv
import psycopg

def print_table(title, columns, rows):
    headers = [column.replace("_", " ").title() for column in columns]
    values = [["—" if value is None else str(value) for value in row] for row in rows]
    widths = [
        max(len(header), *(len(row[index]) for row in values))
        if values else len(header)
        for index, header in enumerate(headers)
    ]
    border = "+-" + "-+-".join("-" * width for width in widths) + "-+"

    def print_row(row):
        print("| " + " | ".join(value.ljust(width) for value, width in zip(row, widths)) + " |")

    print(f"\n{title}")
    print(border)
    print_row(headers)
    print(border)
    for row in values:
        print_row(row)
    print(border)

def run_queries():
    server_dir = Path(__file__).resolve().parent.parent
    load_dotenv(server_dir / ".env")
    conn_string = os.environ["DATABASE_URL"]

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
                with open(server_dir / "queries" / filename) as file:
                    cur.execute(file.read())

                print_table(
                    title,
                    [column.name for column in cur.description],
                    cur.fetchall(),
                )
