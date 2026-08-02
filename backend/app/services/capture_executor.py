from app.models.task import TaskCreate
from app.schemas.analysis import AnalysisType
from app.services.task_service import create_task
from sqlmodel import Session


def execute_analysis(
    session: Session,
    result,
):
    match result.type:
        case AnalysisType.task:
            create_task(
                session,
                TaskCreate(
                    title=result.title,
                    description=result.description,
                    priority=result.priority,
                    due_date=result.due_date,
                    estimated_minutes=result.estimated_minutes,
                ),
            )

        case AnalysisType.ignore:
            return

        case _:
            print(f"Unsupported analysis type: {result.type}")
