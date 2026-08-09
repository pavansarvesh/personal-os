from uuid import UUID

from app.models.task_event import EventTypes, TaskEvent
from sqlmodel import Session


def record_event(
    session: Session,
    task_id: UUID,
    event_type: EventTypes,
    source: str = "user",
) -> TaskEvent:

    event = TaskEvent(
        task_id=task_id,
        event_type=event_type,
        event_source=source,
    )

    session.add(event)

    return event
