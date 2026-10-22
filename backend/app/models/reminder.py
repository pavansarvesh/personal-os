from datetime import datetime
from enum import Enum
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel



class ReminderStatus(str, Enum):
    pending = "pending"
    completed = "completed"
    cancelled = "cancelled"


class ReminderBase(SQLModel):
    title: str
    remind_at: datetime


class Reminder(ReminderBase, table=True):
    __tablename__ = "reminders"

    id: UUID = Field(default_factory=uuid4, primary_key=True)

    status: ReminderStatus = Field(default=ReminderStatus.pending)

    created_at: datetime = Field(default_factory=datetime.utcnow)

    completed_at: datetime | None = None

    notified_at: datetime | None = Field(default=None)


class ReminderCreate(ReminderBase):
    pass


class ReminderRead(ReminderBase):
    id: UUID
    status: ReminderStatus
    created_at: datetime
    completed_at: datetime | None
