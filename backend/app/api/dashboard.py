from datetime import UTC, datetime

from app.core.database import get_session
from app.models.capture import Capture, CaptureRead, CaptureStatus
from app.models.task import Task, TaskRead, TaskStatus
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlmodel import Session, select

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


class DashboardResponse(BaseModel):
    active_tasks: int
    completed_today: int
    overdue: int
    inbox_count: int

    critical: list[TaskRead]
    important: list[TaskRead]
    inbox: list[CaptureRead]


@router.get("/", response_model=DashboardResponse)
def get_dashboard(session: Session = Depends(get_session)):

    now = datetime.now(UTC)

    start_of_today = now.replace(
        hour=0,
        minute=0,
        second=0,
        microsecond=0,
    )

    active_tasks = len(
        session.exec(select(Task).where(Task.status == TaskStatus.active)).all()
    )

    completed_today = len(
        session.exec(select(Task).where(Task.completed_at >= start_of_today)).all()
    )

    overdue = len(
        session.exec(
            select(Task).where(
                Task.status == TaskStatus.active,
                Task.due_date < now,
            )
        ).all()
    )

    inbox_items = session.exec(
        select(Capture).where(Capture.status == CaptureStatus.inbox)
    ).all()

    inbox_count = len(inbox_items)

    critical = session.exec(
        select(Task).where(
            Task.status == TaskStatus.active,
            Task.priority >= 9,
        )
    ).all()

    important = session.exec(
        select(Task).where(
            Task.status == TaskStatus.active,
            Task.priority >= 7,
            Task.priority < 9,
        )
    ).all()

    return DashboardResponse(
        active_tasks=active_tasks,
        completed_today=completed_today,
        overdue=overdue,
        inbox_count=inbox_count,
        critical=critical,
        important=important,
        inbox=inbox_items,
    )
