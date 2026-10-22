from datetime import datetime, timezone

from app.models.reminder import Reminder, ReminderCreate, ReminderStatus
from sqlmodel import Session, select


def create_reminder(
    session: Session,
    reminder: ReminderCreate,
) -> Reminder:

    db_reminder = Reminder.model_validate(reminder)

    session.add(db_reminder)
    session.commit()
    session.refresh(db_reminder)

    return db_reminder


def get_due_reminders(session: Session) -> list[Reminder]:
    """Return pending reminders that are due and haven't been notified."""
    now = datetime.now(timezone.utc)

    statement = (
        select(Reminder)
        .where(
            Reminder.status == ReminderStatus.pending,
            Reminder.remind_at <= now,
            Reminder.notified_at.is_(None),
        )
        .order_by(Reminder.remind_at)
    )

    return list(session.exec(statement).all())


def mark_reminder_notified(
    session: Session,
    reminder_id,
) -> Reminder | None:
    reminder = session.get(Reminder, reminder_id)

    if reminder is None:
        return None

    if reminder.status != ReminderStatus.pending or reminder.notified_at is not None:
        return reminder

    reminder.notified_at = datetime.now(timezone.utc)

    session.add(reminder)
    session.commit()
    session.refresh(reminder)

    return reminder
