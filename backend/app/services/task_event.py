# /app/services/task_event.py
from uuid import UUID
from app.models.task_event import EventTypes, TaskEvent
from app.core.database import get_session
from sqlmodel import Session
from app.models.task_event import EventTypes, TaskEvent



def record_event(
    session: Session,
    task_id: UUID,
    event_type: EventTypes,
    source: str = "user",
):
    event = TaskEvent(
        task_id=task_id,
        event_type=event_type,
        event_source=source,
    )

    session.add(event)