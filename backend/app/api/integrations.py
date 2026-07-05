from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.core.database import get_session
from app.models.capture import Capture
from app.models.integration import IncomingMessage

router = APIRouter(
    prefix="/integrations/messages",
    tags=["Integrations"],
)


@router.post("/")
def receive_message(
    message: IncomingMessage,
    session: Session = Depends(get_session),
):
    capture = Capture(
        source=f"{message.source}:{message.channel}",
        content=message.content,
    )

    session.add(capture)
    session.commit()
    session.refresh(capture)

    return {
        "status": "received",
        "capture_id": capture.id,
    }