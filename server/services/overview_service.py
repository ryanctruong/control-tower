import asyncio
import json
import logging
from functools import partial

from fastapi import Request
from fastapi.encoders import jsonable_encoder

import config
import src.utils.db as db
import src.utils.cloud_run_health as cloud_run_health

logger = logging.getLogger(__name__)
query_slots = asyncio.Semaphore(6)

def sql_query(filename, path="pweb"):
    with db.get_connection() as conn:
        return db.get_sql_data(conn, path, filename)

def overview_tasks():
    tasks = {
        name: partial(sql_query, f"{filename}_stats.sql")
        for name, filename in {
            "contact": "contact", "daily": "daily", "pages": "page",
            "sessions": "session", "visitors": "visitor",
        }.items()
    }
    tasks.update({
        "ghostbuster_totals": partial(sql_query, "total_stats.sql", "ghostbuster"),
        "ghostbuster_latest": partial(sql_query, "lastest_email.sql", "ghostbuster"),
        "ai_usage": partial(db.get_gcp_data, "gcp", "ai_stats.sql"),
        "billing": partial(db.get_gcp_data, "gcp", "billing_stats.sql"),
        "vertex_billing": partial(db.get_gcp_data, "gcp", "vertex_ai_billing_stats.sql"),
        "cloud_run_health": partial(cloud_run_health.get_cloud_run_health,
                                    config.GCP_PROJECT_ID, config.GCP_CLOUD_RUN_REGIONS),
    })
    return tasks

def event(name, payload):
    return f"event: {name}\ndata: {json.dumps(jsonable_encoder(payload))}\n\n"

async def run_section(section, query):
    await query_slots.acquire()
    worker = asyncio.create_task(asyncio.to_thread(query))

    def finished(task):
        query_slots.release()
        if not task.cancelled():
            task.exception()

    worker.add_done_callback(finished)
    try:
        return section, await asyncio.shield(worker), None
    except Exception:
        logger.exception("Overview section failed: %s", section)
        return section, None, "This section could not be loaded."

async def stream_overview(request: Request):
    queries = overview_tasks()
    yield event("start", {"sections": list(queries)})
    pending = {asyncio.create_task(run_section(name, query))
               for name, query in queries.items()}
    succeeded, failed = [], []
    try:
        while pending:
            if await request.is_disconnected():
                return
            done, pending = await asyncio.wait(
                pending, timeout=10, return_when=asyncio.FIRST_COMPLETED)
            if not done:
                yield ": heartbeat\n\n"
            for task in done:
                section, data, error = task.result()
                if error:
                    failed.append(section)
                    yield event("section_error", {"section": section, "message": error})
                else:
                    succeeded.append(section)
                    yield event("result", {"section": section, "data": data})
        yield event("complete", {"succeeded": succeeded, "failed": failed})
    finally:
        for task in pending:
            task.cancel()
        await asyncio.gather(*pending, return_exceptions=True)
