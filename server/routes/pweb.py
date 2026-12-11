from fastapi import APIRouter

import src.utils.db as db
import src.services.pweb_services as pweb_services

pweb_router = APIRouter()

@pweb_router.get("/pweb")
def pweb_check():
    conn = db.get_connection()
    data = pweb_services.get_sql_data(conn, "traffic.sql")
    conn.close()

    return data