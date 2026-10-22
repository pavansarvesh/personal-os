from datetime import timezone

from app.models.reminder import ReminderCreate
from app.models.task import TaskCreate
from app.schemas.analysis import AnalysisResult, AnalysisType
from app.services.reminder_service import create_reminder
from app.services.task_service import create_task
from sqlmodel import Session


def execute_analysis(session: Session, result: AnalysisResult):

    match result.type:
        case AnalysisType.task:
            task = TaskCreate(
                title=result.title,
                description=result.description,
                priority=result.priority,
                due_date=result.due_date,
            )

            create_task(session, task)

        case AnalysisType.reminder:
            if result.due_date is None:
                print("Reminder has no remind_at, skipping")
                return

            remind_at = result.due_date

            if remind_at.tzinfo is None:
                raise ValueError(
                    "AI returned a reminder time without timezone information"
                )

            reminder = ReminderCreate(
                title=result.title,
                remind_at=remind_at.astimezone(timezone.utc),
            )

            create_reminder(session, reminder)

        case AnalysisType.ignore:
            return

        case _:
            print(f"{result.type} not implemented")
