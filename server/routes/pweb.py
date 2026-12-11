from fastapi import APIRouter

import src.services.pweb_services as pweb_services

pweb_router = APIRouter()

@pweb_router.get("/pweb")
def pweb_check():
    return pweb_services.pweb_data()