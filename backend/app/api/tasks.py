# /api/tasks.py

from datetime import datetime
from uuid import UUID

from app.core.database import get_session
from app.models.tasks import (
    Task,
    TaskCreate,
    TaskRead,
    TaskStatus,
    TaskUpdate,
)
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

    updates = task_update.model_dump(exclude_unset=True)

    for key, value in updates.items():
        setattr(task, key, value)

    task.updated_at = datetime.utcnow()

    if task.status == TaskStatus.completed:
        task.completed_at = datetime.utcnow()
    elif task.status != TaskStatus.completed:
        task.completed_at = None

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
    task.status = TaskStatus.archived
    task.updated_at = datetime.utcnow()
    session.add(task)
    session.commit()
    session.refresh(task)

    return {
        "message": "Task archived",
        "task_id": id,
    }
