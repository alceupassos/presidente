from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime, Integer, Float, Boolean, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid
import enum


class PersonType(str, enum.Enum):
    CANDIDATE = "candidate"
    MINISTER = "minister"
    PARLIAMENTARIAN = "parliamentarian"
    INFLUENCER = "influencer"
    COLUMNIST = "columnist"
    JOURNALIST = "journalist"
    OTHER = "other"


class Spectrum(str, enum.Enum):
    LEFT = "left"
    CENTER_LEFT = "center_left"
    CENTER = "center"
    CENTER_RIGHT = "center_right"
    RIGHT = "right"
    INSTITUTIONAL = "institutional"


class Person(Base):
    __tablename__ = "persons"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    display_name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    person_type: Mapped[PersonType] = mapped_column(SQLEnum(PersonType), nullable=False)
    spectrum: Mapped[Optional[Spectrum]] = mapped_column(SQLEnum(Spectrum), nullable=True)
    party: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    state: Mapped[Optional[str]] = mapped_column(String(2), nullable=True)
    photo_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    bio: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    social_accounts: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    polls: Mapped[list["Poll"]] = relationship(back_populates="candidate", foreign_keys="Poll.candidate_id")
    social_posts: Mapped[list["SocialPost"]] = relationship(back_populates="author")
    votes: Mapped[list["DeputyVote"]] = relationship(back_populates="deputy")