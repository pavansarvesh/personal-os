from pydantic import BaseModel


class NextAction(BaseModel):
    task_id: str
    title: str
    score: int
