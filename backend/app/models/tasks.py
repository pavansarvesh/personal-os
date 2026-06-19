# model/tasks.py
from datetime import datetime
from enum import Enum
from typing import Optional
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class TaskStatus(str, Enum):
    active = "active"
    completed = "completed"
    archived = "archived"


class TaskBase(SQLModel):
    title: str
    description: Optional[str] = None

    priority: int = Field(
        default=0,
        ge=0,
        le=10,
        description="Manual priority score from 0-10",
    )

    due_date: Optional[datetime] = None

    estimated_minutes: Optional[int] = Field(
        default=None,
        ge=0,
    )


class Task(TaskBase, table=True):
    __tablename__ = "tasks"

    id: UUID = Field(
        default_factory=uuid4,
        primary_key=True,
        index=True,
    )

    status: TaskStatus = Field(
        default=TaskStatus.active,
    )

    actual_minutes: Optional[int] = Field(
        default=None,
        ge=0,
    )

    times_postponed: int = Field(
        default=0,
        ge=0,
    )

    project_id: Optional[UUID] = Field(
        default=None,
        foreign_key="projects.id",
    )
    project_id: Optional[UUID] = None

    created_at: datetime = Field(
        default_factory=datetime.utcnow,
    )

    updated_at: datetime = Field(
        default_factory=datetime.utcnow,
    )

    completed_at: Optional[datetime] = None


class TaskCreate(TaskBase):
    """
    Used for POST /tasks
    """

    pass


class TaskUpdate(SQLModel):
    """
    Used for PATCH /tasks/{id}
    """

    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[int] = Field(
        default=None,
        ge=0,
        le=10,
    )

    status: Optional[TaskStatus] = None

    due_date: Optional[datetime] = None

    estimated_minutes: Optional[int] = Field(
        default=None,
        ge=0,
    )

    actual_minutes: Optional[int] = Field(
        default=None,
        ge=0,
    )

    times_postponed: Optional[int] = Field(
        default=None,
        ge=0,
    )

    project_id: Optional[UUID] = None


# class TaskDelete(SQLModel):
#     """
#     Used for DELETE /tasks/{id}
#     """

#     status: TaskStatus = TaskStatus.archived


class TaskRead(TaskBase):
    """
    Used as response model
    """

    id: UUID
    status: TaskStatus
    actual_minutes: Optional[int]
    times_postponed: int
    project_id: Optional[UUID]
    created_at: datetime
    updated_at: datetime
    completed_at: Optional[datetime]
