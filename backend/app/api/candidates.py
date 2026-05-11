from typing import Optional
from uuid import UUID
from fastapi import APIRouter, Query
from app.schemas import PersonResponse

router = APIRouter()


@router.get("/candidates", response_model=list[PersonResponse])
async def list_candidates(
    party: Optional[str] = Query(None, description="Filter by party"),
    state: Optional[str] = Query(None, description="Filter by state"),
    limit: int = Query(20, ge=1, le=100),
):
    # Placeholder - will connect to DB
    return []


@router.get("/candidates/{candidate_id}", response_model=PersonResponse)
async def get_candidate(candidate_id: UUID):
    # Placeholder - will connect to DB
    pass


@router.get("/candidates/{candidate_id}/polls")
async def get_candidate_polls(candidate_id: UUID):
    # Placeholder - will return poll history for candidate
    pass


@router.get("/candidates/{candidate_id}/social")
async def get_candidate_social(candidate_id: UUID):
    # Placeholder - will return social metrics for candidate
    pass