from datetime import UTC, datetime
from enum import Enum
from typing import Optional
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class CaptureStatus(str, Enum):
    inbox = "inbox"
    processed = "processed"
    archived = "archived"


class CaptureSource(str, Enum):
    dashboard = "dashboard"
    whatsapp = "whatsapp"
    email = "email"
    discord = "discord"
    manual = "manual"


class CaptureBase(SQLModel):
    content: str


class Capture(CaptureBase, table=True):
    __tablename__ = "captures"

    id: UUID = Field(default_factory=uuid4, primary_key=True)

    source: CaptureSource = Field(default=CaptureSource.manual)

    # WhatsApp / Email / Discord metadata
    channel: str | None = None
    channel_id: str | None = None
    sender: str | None = None

    source_timestamp: datetime | None = None

    status: CaptureStatus = Field(default=CaptureStatus.inbox)

    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    processed_at: datetime | None = None


class CaptureCreate(CaptureBase):
    source: CaptureSource


class CaptureUpdate(SQLModel):
    source: Optional[CaptureSource] = None
    content: Optional[str] = None
    status: CaptureStatus | None = None


class CaptureRead(CaptureBase):
    id: UUID

    source: CaptureSource

    channel: str | None = None
    channel_id: str | None = None
    sender: str | None = None

    source_timestamp: datetime | None = None

    status: CaptureStatus

    created_at: datetime
    processed_at: datetime | None