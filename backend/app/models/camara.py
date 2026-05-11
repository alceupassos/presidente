from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID
from app.core.database import Base
import uuid
import enum


class VoteOption(str, enum.Enum):
    YES = "yes"
    NO = "no"
    ABSTENTION = "abstention"
    OBSTRUCTION = "obstruction"
    ABSENT = "absent"
    BLOCKED = "blocked"
    NULL = "null"


class VotingSession(Base):
    __tablename__ = "voting_sessions"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    organ_id: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    session_type: Mapped[str] = mapped_column(String(50), nullable=False)
    date: Mapped[datetime] = mapped_column(DateTime, nullable=False, index=True)
    title: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    result: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    source_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    votes: Mapped[list["DeputyVote"]] = relationship(back_populates="session")


class DeputyVote(Base):
    __tablename__ = "deputy_votes"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    session_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("voting_sessions.id"), nullable=False)
    deputy_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("persons.id"), nullable=False)

    vote: Mapped[VoteOption] = mapped_column(String(20), nullable=False)
    party_at_moment: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    state_at_moment: Mapped[Optional[str]] = mapped_column(String(2), nullable=True)
    aligned_with_party: Mapped[bool] = mapped_column(Boolean, nullable=True)
    aligned_with_government: Mapped[Optional[bool]] = mapped_column(Boolean, nullable=True)
    government_orientation: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    session: Mapped["VotingSession"] = relationship(back_populates="votes")
    deputy: Mapped["Person"] = relationship(back_populates="votes")