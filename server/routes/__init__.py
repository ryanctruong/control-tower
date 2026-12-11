from fastapi import APIRouter

from .health import health_router
from .pweb import pweb_router

api_router = APIRouter(prefix="/api")

api_router.include_router(health_router, tags=["Health"])
api_router.include_router(pweb_router, tags=["Pweb"])