from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid


class SocialAccount(Base):
    __tablename__ = "social_accounts"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    person_id: Mapped[Optional[uuid.UUID]] = mapped_column(UUID(as_uuid=True), ForeignKey("persons.id"), nullable=True)
    platform: Mapped[str] = mapped_column(String(50), nullable=False)
    username: Mapped[str] = mapped_column(String(255), nullable=False)
    display_name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    profile_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    followers_count: Mapped[Optional[int]] = mapped_column(default=0)
    is_verified: Mapped[bool] = mapped_column(default=False)
    is_active: Mapped[bool] = mapped_column(default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    posts: Mapped[list["SocialPost"]] = relationship(back_populates="account")


class SocialPost(Base):
    __tablename__ = "social_posts"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    account_id: Mapped[Optional[uuid.UUID]] = mapped_column(UUID(as_uuid=True), ForeignKey("social_accounts.id"), nullable=True)
    author_id: Mapped[Optional[uuid.UUID]] = mapped_column(UUID(as_uuid=True), ForeignKey("persons.id"), nullable=True)

    platform: Mapped[str] = mapped_column(String(50), nullable=False)
    post_id: Mapped[str] = mapped_column(String(255), nullable=False)
    content: Mapped[str] = mapped_column(Text)

    content_type: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    published_at: Mapped[datetime] = mapped_column(DateTime)

    views_count: Mapped[Optional[int]] = mapped_column(default=0)
    likes_count: Mapped[Optional[int]] = mapped_column(default=0)
    shares_count: Mapped[Optional[int]] = mapped_column(default=0)
    comments_count: Mapped[Optional[int]] = mapped_column(default=0)
    engagement_rate: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    hashtags: Mapped[Optional[list[str]]] = mapped_column(JSONB, nullable=True)]
    mentions: Mapped[Optional[list[str]]] = mapped_column(JSONB, nullable=True)]
    themes: Mapped[Optional[list[str]]] = mapped_column(JSONB, nullable=True)]

    sentiment_score: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    sentiment_label: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    virality_score: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    account: Mapped["SocialAccount"] = relationship(back_populates="posts")
    author: Mapped["Person"] = relationship(back_populates="social_posts")