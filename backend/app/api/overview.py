from datetime import datetime
from fastapi import APIRouter, Query
from app.schemas import HealthResponse, LiveOverviewResponse, OverviewResponse
from app.services.live_overview import get_live_overview

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="ok",
        timestamp=datetime.utcnow(),
    )


@router.get("/overview", response_model=OverviewResponse)
async def get_overview():
    return OverviewResponse(
        last_update=datetime.utcnow()
    )


@router.get("/overview/live", response_model=LiveOverviewResponse)
async def get_live_news_overview(refresh: bool = Query(False)):
    return await get_live_overview(force_refresh=refresh)
