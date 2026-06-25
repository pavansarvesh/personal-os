# /api/tasks.py

from datetime import datetime
from uuid import UUID

from app.core.database import get_session
from app.models.task import (
    Task,
    TaskCreate,
    TaskRead,
    TaskStatus,
    TaskUpdate,
)
from app.models.task_event import (
    TaskEvent,
    EventTypes
)
from app.services.task_event import record_event
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select

# 1. Initialize the router with a prefix and tag for documentation
router = APIRouter(prefix="/tasks", tags=["Tasks"])


# ---ENDPOINTS---
@router.post(
    "/",
    status_code=status.HTTP_201_CREATED,
)
def create_task(task: TaskCreate, session: Session = Depends(get_session)):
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
    return db_task

@router.get("/")
def get_all_tasks(session: Session = Depends(get_session)):
    statement = select(Task)
    all_tasks = session.exec(statement).all()

    return all_tasks


@router.get("/{id}", response_model=TaskRead)
def get_task(id: UUID, session: Session = Depends(get_session)):
    task = session.get(Task, id)

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return task


@router.patch("/{id}", response_model=TaskRead)
def update_task(
    id: UUID, task_update: TaskUpdate, session: Session = Depends(get_session)
):
    task = session.get(Task, id)

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task Not Found",
        )

    if task.status == TaskStatus.archived:
        raise HTTPException(
            status_code=400,
            detail="Archived tasks cannot be modified"
        )

    updates = task_update.model_dump(exclude_unset=True)

    old_status = task.status
    for key, value in updates.items():
        setattr(task, key, value)

    task.updated_at = datetime.utcnow()

    if (old_status != TaskStatus.completed and task.status == TaskStatus.completed):
        task.completed_at = datetime.utcnow()

        record_event(
            session=session,
            task_id=task.id,
            event_type=EventTypes.completed,
        )


    session.add(task)
    session.commit()
    session.refresh(task)

    return task


@router.delete("/{id}", status_code=status.HTTP_200_OK)
def delete_task(id: UUID, session: Session = Depends(get_session)):
    task = session.get(Task, id)
    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task Not Found",
        )
    if task.status != TaskStatus.archived:
        task.status = TaskStatus.archived

        record_event(
            session=session,
            task_id=task.id,
            event_type=EventTypes.archived,
        )

    session.add(task)
    session.commit()
    session.refresh(task)

    return {
        "message": "Task archived",
        "task_id": id,
    }
