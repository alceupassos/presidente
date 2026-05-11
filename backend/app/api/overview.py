from datetime import datetime
from fastapi import APIRouter, Query
from app.schemas import HealthResponse, OverviewResponse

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