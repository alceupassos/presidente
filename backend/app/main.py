from datetime import datetime
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import get_settings
from app.api import polls, candidates, news, institutions, overview

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print(f"Starting {settings.app_name} API...")
    yield
    # Shutdown
    print("Shutting down...")


app = FastAPI(
    title=settings.app_name,
    description="API for Portal Público de Política, Poder e Eleições 2026",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(overview.router, prefix=settings.api_v1_prefix, tags=["overview"])
app.include_router(polls.router, prefix=settings.api_v1_prefix, tags=["polls"])
app.include_router(candidates.router, prefix=settings.api_v1_prefix, tags=["candidates"])
app.include_router(news.router, prefix=settings.api_v1_prefix, tags=["news"])
app.include_router(institutions.router, prefix=settings.api_v1_prefix, tags=["institutions"])