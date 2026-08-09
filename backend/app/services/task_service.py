from app.models.task import Task, TaskCreate, TaskStatus
from app.models.task_event import EventTypes
from app.services.task_event import record_event
from sqlmodel import Session, select


def create_task(
    session: Session,
    task: TaskCreate,
) -> Task:

    db_task = Task.model_validate(task)

    normalized_title = db_task.title.strip().lower()

    existing_tasks = session.exec(
        select(Task).where(Task.status == TaskStatus.active)
    ).all()

    for existing in existing_tasks:
        if existing.title.strip().lower() == normalized_title:
            return existing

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
