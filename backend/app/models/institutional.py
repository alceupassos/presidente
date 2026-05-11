from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime, Float, Boolean, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid
import enum


class EventType(str, enum.Enum):
    JUDGMENT = "judgment"
    SESSION = "session"
    VOTE = "vote"
    ANNOUNCEMENT = "announcement"
    AGENDA = "agenda"
    HEARING = "hearing"
    CPI = "cpi"


class InstitutionalEvent(Base):
    __tablename__ = "institutional_events"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    event_type: Mapped[EventType] = mapped_column(SQLEnum(EventType), nullable=False)
    organ: Mapped[str] = mapped_column(String(100), nullable=False, index=True)

    title: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    summary: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    scheduled_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    started_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    ended_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)

    location: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    source_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    themes: Mapped[Optional[list[str]]] = mapped_column(JSONB, nullable=True)
    actors: Mapped[Optional[list[str]]] = mapped_column(JSONB, nullable=True)
    related_bills: Mapped[Optional[list[str]]] = mapped_column(JSONB, nullable=True)
    related_persons: Mapped[Optional[list[uuid.UUID]]] = mapped_column(JSONB, nullable=True)

    political_relevance: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    media_volume: Mapped[Optional[int]] = mapped_column(default=0)
    social_volume: Mapped[Optional[int]] = mapped_column(default=0)
    search_volume: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
