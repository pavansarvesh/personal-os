from fastapi import FastAPI

from app.api.captures import router as capture_router
from app.api.dashboard import router as dashboard_router
from app.api.projects import router as project_router
from app.api.tasks import router as task_router

app = FastAPI()

app.include_router(task_router, prefix="/api/v1")
app.include_router(dashboard_router, prefix="/api/v1")
app.include_router(project_router, prefix="/api/v1")
app.include_router(capture_router, prefix="/api/v1")


@app.get("/")
async def root():
    return {"message": "Hello World from root main.py"}
