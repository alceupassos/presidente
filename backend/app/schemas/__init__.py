from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
import uuid


class PersonBase(BaseModel):
    name: str
    display_name: Optional[str] = None
    person_type: str
    spectrum: Optional[str] = None
    party: Optional[str] = None
    state: Optional[str] = None


class PersonCreate(PersonBase):
    pass


class PersonResponse(PersonBase):
    id: uuid.UUID
    photo_url: Optional[str] = None
    bio: Optional[str] = None
    is_active: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class OrganizationBase(BaseModel):
    name: str
    org_type: str
    short_name: Optional[str] = None


class OrganizationResponse(OrganizationBase):
    id: uuid.UUID
    spectrum: Optional[str] = None
    website: Optional[str] = None
    logo_url: Optional[str] = None
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class PollResultBase(BaseModel):
    candidate_id: uuid.UUID
    scenario_type: str
    scenario_name: Optional[str] = None
    voting_intention: float
    rejection: Optional[float] = None


class PollResultResponse(PollResultBase):
    id: uuid.UUID
    candidate: Optional[PersonResponse] = None

    class Config:
        from_attributes = True


class PollBase(BaseModel):
    institute: str
    contractor: Optional[str] = None
    state: Optional[str] = None
    region: Optional[str] = None


class PollResponse(PollBase):
    id: uuid.UUID
    field_start: Optional[datetime] = None
    field_end: Optional[datetime] = None
    release_date: datetime
    universe: Optional[int] = None
    sample_size: Optional[int] = None
    margin_of_error: Optional[float] = None
    confidence_level: Optional[float] = None
    tse_record: Optional[str] = None
    source_url: Optional[str] = None
    status: str
    results: list[PollResultResponse] = []

    class Config:
        from_attributes = True


class NewsItemBase(BaseModel):
    original_title: str
    original_url: str


class NewsItemResponse(NewsItemBase):
    id: uuid.UUID
    rewritten_title: Optional[str] = None
    summary: Optional[str] = None
    subtitle: Optional[str] = None
    published_at: Optional[datetime] = None
    collected_at: datetime
    theme_tags: list[str] = []
    sentiment_score: Optional[float] = None
    sentiment_label: Optional[str] = None
    relevance_score: Optional[float] = None

    class Config:
        from_attributes = True


class InstitutionalEventBase(BaseModel):
    title: str
    event_type: str
    organ: str


class InstitutionalEventResponse(InstitutionalEventBase):
    id: uuid.UUID
    description: Optional[str] = None
    scheduled_at: Optional[datetime] = None
    started_at: Optional[datetime] = None
    ended_at: Optional[datetime] = None
    political_relevance: Optional[float] = None
    themes: list[str] = []

    class Config:
        from_attributes = True


class HealthResponse(BaseModel):
    status: str
    timestamp: datetime
    version: str = "0.1.0"


class OverviewResponse(BaseModel):
    total_polls: int = 0
    total_candidates: int = 0
    total_news: int = 0
    total_events: int = 0
    last_update: Optional[datetime] = None


class LiveHeadline(BaseModel):
    source_key: Optional[str] = None
    source: str
    title: str
    url: str
    published_at: Optional[datetime] = None
    summary: Optional[str] = None
    tags: list[str] = []


class LiveSourceCard(BaseModel):
    source_key: Optional[str] = None
    source: str
    label: str
    count: int = 0
    last_update: Optional[datetime] = None
    latest_title: Optional[str] = None
    latest_url: Optional[str] = None


class LiveOverviewResponse(BaseModel):
    generated_at: datetime
    ticker_items: list[LiveHeadline] = []
    top_headlines: list[LiveHeadline] = []
    source_cards: list[LiveSourceCard] = []
    trending_topics: list[str] = []
