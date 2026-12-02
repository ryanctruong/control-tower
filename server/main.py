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