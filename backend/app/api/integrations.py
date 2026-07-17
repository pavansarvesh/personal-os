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
        source=message.source,
        channel=message.channel,
        channel_id=message.channel_id,
        sender=message.sender,
        content=message.content,
        source_timestamp=message.timestamp,
    )

    session.add(capture)
    session.commit()
    session.refresh(capture)

    return {
        "status": "received",
        "capture": {
            "id": str(capture.id),
            "source": capture.source,
            "channel": capture.channel,
            "sender": capture.sender,
            "content": capture.content,
        },
    }