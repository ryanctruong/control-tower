from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse

import services.overview_service as overview_service

overview_router = APIRouter()

@overview_router.get("/overview")
async def overview(request: Request):
    return StreamingResponse(
        overview_service.stream_overview(request),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
