from app.models.task import Task, TaskCreate
from app.models.task_event import EventTypes
from app.services.task_event import record_event
from sqlmodel import Session


def create_task(
    session: Session,
    task: TaskCreate,
) -> Task:
    db_task = Task.model_validate(task)

    session.add(db_task)
    session.commit()
    session.refresh(db_task)

    record_event(
        session=session,
        task_id=db_task.id,
        event_type=EventTypes.created,
    )

    session.commit()
    session.refresh(db_task)

    return db_task
