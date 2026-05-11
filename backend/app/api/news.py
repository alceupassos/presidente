from typing import Optional
from fastapi import APIRouter, Query
from app.schemas import NewsItemResponse

router = APIRouter()


@router.get("/news", response_model=list[NewsItemResponse])
async def list_news(
    theme: Optional[str] = Query(None, description="Filter by theme tag"),
    organ: Optional[str] = Query(None, description="Filter by organ tag"),
    spectrum: Optional[str] = Query(None, description="Filter by editorial spectrum"),
    limit: int = Query(20, ge=1, le=100),
):
    # Placeholder - will connect to DB
    return []


@router.get("/news/clusters")
async def list_news_clusters(limit: int = Query(10, ge=1, le=50)):
    # Placeholder - will return grouped news clusters
    pass