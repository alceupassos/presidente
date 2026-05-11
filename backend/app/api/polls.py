from typing import Optional
from uuid import UUID
from fastapi import APIRouter, Query
from app.schemas import PollResponse

router = APIRouter()


@router.get("/polls", response_model=list[PollResponse])
async def list_polls(
    institute: Optional[str] = Query(None, description="Filter by institute"),
    region: Optional[str] = Query(None, description="Filter by region (e.g., 'national', 'northeast')"),
    state: Optional[str] = Query(None, description="Filter by state code (e.g., 'SP', 'RJ')"),
    limit: int = Query(20, ge=1, le=100),
):
    # Placeholder - will connect to DB
    return []


@router.get("/polls/{poll_id}", response_model=PollResponse)
async def get_poll(poll_id: UUID):
    # Placeholder - will connect to DB
    pass