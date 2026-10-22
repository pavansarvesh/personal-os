from uuid import UUID

from app.core.database import get_session
from app.models.reminder import ReminderRead
from app.services.reminder_service import get_due_reminders, mark_reminder_notified
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session

router = APIRouter(
    prefix="/reminders",
    tags=["Reminders"],
)


@router.get("/due", response_model=list[ReminderRead])
def list_due_reminders(
    session: Session = Depends(get_session),
):
    return get_due_reminders(session)


@router.post("/{reminder_id}/notified")
def acknowledge_reminder(
    reminder_id: UUID,
    session: Session = Depends(get_session),
):
    reminder = mark_reminder_notified(session, reminder_id)

    if reminder is None:
        raise HTTPException(
            status_code=404,
            detail="Reminder not found",
        )

    return {
        "status": "notified",
        "reminder_id": str(reminder.id),
        "notified_at": reminder.notified_at,
    }
