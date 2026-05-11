from typing import Optional
from fastapi import APIRouter, Query
from app.schemas import InstitutionalEventResponse

router = APIRouter()


@router.get("/institutions/stj/events", response_model=list[InstitutionalEventResponse])
async def get_stj_events(
    theme: Optional[str] = Query(None),
    limit: int = Query(20, ge=1, le=100),
):
    # Placeholder
    return []


@router.get("/institutions/camara/votings", response_model=list[dict])
async def get_camara_votings(
    date: Optional[str] = Query(None, description="Filter by date (YYYY-MM-DD)"),
    limit: int = Query(20, ge=1, le=100),
):
    # Placeholder
    return []


@router.get("/institutions/camara/parties")
async def get_camara_parties():
    # Placeholder - will return party discipline metrics
    pass


@router.get("/institutions/senado/events", response_model=list[InstitutionalEventResponse])
async def get_senado_events(limit: int = Query(20, ge=1, le=100)):
    # Placeholder
    return []


@router.get("/institutions/planalto/news")
async def get_planalto_news(limit: int = Query(20, ge=1, le=100)):
    # Placeholder
    pass


@router.get("/institutions/overview")
async def get_institutions_overview():
    # Placeholder - summary of all 4 institutions
    pass