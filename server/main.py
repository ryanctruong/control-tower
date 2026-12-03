import os
from dotenv import load_dotenv
import psycopg

load_dotenv()

conn_string = os.environ["DATABASE_URL"]

with psycopg.connect(conn_string) as conn:
    with conn.cursor() as cur:
        cur.execute("SELECT version();")
        db_version = cur.fetchone()[0]
        print(f"Connected to: {db_version}")

        queries = [
            ("Total site visits", "total_site_visits.sql"),
            ("Average session duration", "average_session.sql"),
            ("Return visits", "return_visits.sql"),
            ("Popular pages", "popular_page.sql"),
            ("Daily traffic", "daily_trafic.sql"),
            ("Traffic sources", "traffic_type.sql"),
            ("Visit locations", "visit_locations.sql"),
        ]

        for title, filename in queries:
            with open(f"queries/{filename}") as file:
                cur.execute(file.read())

            print(f"\n{title}")
            print(" | ".join(column.name for column in cur.description))
            for row in cur.fetchall():
                print(" | ".join(str(value) for value in row))
