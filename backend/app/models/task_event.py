from sqlmodel import SQLModel, Field
from uuid import UUID, uuid4
from datetime import datetime, UTC
from enum import Enum

class EventTypes(str, Enum):
    created = "created"
    completed = "completed"
    postponed = "postponed"
    promoted = "promoted"
    demoted = "demoted"
    archived ="archived"

class TaskEvent(SQLModel, table=True):
    __tablename__ = "task_events"

    id:UUID = Field(
        default_factory=uuid4,
        primary_key=True,
    )
    task_id: UUID
    event_type: EventTypes
    event_source:str = "user"
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(UTC)
    )