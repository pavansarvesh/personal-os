from typing import Literal, Optional
from uuid import UUID, uuid4

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


class DashboardResponse(BaseModel):
    critical: list
    important: list
    inbox: list

    active_tasks: int
    completed_today: int
    overdue: int

    insights: list[str]


@router.get("/")
def get_dashboard():
    return DashboardResponse(
        critical=[],
        important=[],
        inbox=[],
        active_tasks=0,
        completed_today=0,
        overdue=0,
        insights=[],
    )
