from datetime import datetime
from enum import Enum

from pydantic import BaseModel


class AnalysisType(str, Enum):
    task = "task"
    reminder = "reminder"
    calendar = "calendar"
    project = "project"
    ignore = "ignore"


class AnalysisResult(BaseModel):
    type: AnalysisType

    title: str | None = None
    description: str | None = None

    priority: int | None = None

    due_date: datetime | None = None

    confidence: float
