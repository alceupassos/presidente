from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime, Integer, Float, Boolean, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid
import enum


class PollStatus(str, enum.Enum):
    RELEASED = "released"
    REGISTERED = "registered"
    IN_FIELD = "in_field"
    CANCELLED = "cancelled"


class ScenarioType(str, enum.Enum):
    FIRST_ROUND = "first_round"
    SECOND_ROUND = "second_round"


class Poll(Base):
    __tablename__ = "polls"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    institute: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    contractor: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    state: Mapped[Optional[str]] = mapped_column(String(2), nullable=True)
    region: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)

    field_start: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    field_end: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    release_date: Mapped[datetime] = mapped_column(DateTime, nullable=False)

    universe: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    sample_size: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    margin_of_error: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    confidence_level: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    tse_record: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    source_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    record_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    status: Mapped[PollStatus] = mapped_column(SQLEnum(PollStatus), default=PollStatus.RELEASED)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    results: Mapped[list["PollResult"]] = relationship(back_populates="poll", cascade="all, delete-orphan")


class PollResult(Base):
    __tablename__ = "poll_results"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    poll_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("polls.id"), nullable=False)
    candidate_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("persons.id"), nullable=False)

    scenario_type: Mapped[ScenarioType] = mapped_column(SQLEnum(ScenarioType), nullable=False)
    scenario_name: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)

    voting_intention: Mapped[float] = mapped_column(Float, nullable=False)
    rejection: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    poll: Mapped["Poll"] = relationship(back_populates="results")
    candidate: Mapped["Person"] = relationship(back_populates="polls")