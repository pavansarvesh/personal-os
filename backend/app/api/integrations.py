from app.core.database import get_session
from app.models.capture import Capture
from app.models.integration import IncomingMessage
from app.services.capture_process import process_capture
from fastapi import APIRouter, Depends
from sqlmodel import Session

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

    # Process the capture
    process_capture(
        session=session,
        capture=capture,
    )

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
