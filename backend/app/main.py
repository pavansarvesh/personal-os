from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.api.ai_health import router as ai_health
from app.api.ai_recommend import router as ai_recommend
from app.api.captures import router as capture_router
from app.api.dashboard import router as dashboard_router
from app.api.integrations import router as integration_router
from app.api.projects import router as project_router
from app.api.reminders import router as reminder_router
from app.api.tasks import router as task_router
from app.services.gemini_provider import GeminiUnavailableError

app = FastAPI()


@app.exception_handler(GeminiUnavailableError)
async def handle_gemini_unavailable(
    request: Request,
    exc: GeminiUnavailableError,
) -> JSONResponse:
    return JSONResponse(
        status_code=503,
        content={"detail": str(exc)},
        headers={"Retry-After": "5"},
    )


app.include_router(task_router, prefix="/api/v1")
app.include_router(dashboard_router, prefix="/api/v1")
app.include_router(project_router, prefix="/api/v1")
app.include_router(capture_router, prefix="/api/v1")
app.include_router(ai_health, prefix="/api/v1")
app.include_router(ai_recommend, prefix="/api/v1")
app.include_router(integration_router, prefix="/api/v1")
app.include_router(reminder_router, prefix="/api/v1")


@app.get("/")
async def root():
    return {"message": "Hello World from root main.py"}
