from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import api_router


def create_app() -> FastAPI:
    """Application factory to ease testing."""
    application = FastAPI(
        title="Eywa Backend",
        description="FastAPI service powering Eywa CRM",
        version="0.1.0",
    )
    
    # Настройка CORS для разрешения запросов с фронтенда
    application.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:3000",
            "http://127.0.0.1:3000",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    
    application.include_router(api_router)
    return application


app = create_app()

