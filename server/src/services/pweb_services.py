from pathlib import Path

import src.utils.db as db

def get_sql_data(conn, query):
    with conn.cursor() as cur:
        query_path = Path(__file__).resolve().parents[2] / "queries" / "website" / query
        with open(query_path) as file:
            cur.execute(file.read())

        columns = [column.name for column in cur.description]
        return [dict(zip(columns, row)) for row in cur.fetchall()]

def pweb_data():
    conn = db.get_connection()

    data = {}

    queries = [
        {"total_site_visitors": "total_site_visits.sql"},
        {"visit_locations": "visit_locations.sql"},
        {"popular_pages": "popular_page.sql"},
        {"traffic_sources": "traffic_type.sql"},
        {"daily_traffic": "daily_trafic.sql"}
    ]

    for query in queries:
        for key, value in query.items():
            data[key] = get_sql_data(conn, value)

    conn.close()

    return data