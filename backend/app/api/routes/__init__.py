from fastapi import APIRouter

from . import health, clients, dashboard, applications, auth, audio


api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(auth.router, prefix="/api/auth", tags=["auth"])
api_router.include_router(audio.router)
api_router.include_router(clients.router, prefix="/api", tags=["clients"])
api_router.include_router(dashboard.router)
api_router.include_router(applications.router, prefix="/api", tags=["applications"])

