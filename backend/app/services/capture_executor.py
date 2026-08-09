from app.models.task import TaskCreate
from app.schemas.analysis import AnalysisResult, AnalysisType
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

        case AnalysisType.ignore:
            return

        case _:
            print(f"{result.type} not implemented")
