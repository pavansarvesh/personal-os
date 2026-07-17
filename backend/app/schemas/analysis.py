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
    confidence: float
    data: dict = {}