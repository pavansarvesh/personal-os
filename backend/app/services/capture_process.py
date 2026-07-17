from sqlmodel import Session

from app.models.capture import Capture, CaptureStatus
from app.services.capture_analyzer import analyze_capture


def process_capture(
    session: Session,
    capture: Capture,
) -> Capture:

    result = analyze_capture(capture)

    print(result)  # temporary, until Gemini/task creation

    capture.status = CaptureStatus.processed

    session.add(capture)
    session.commit()
    session.refresh(capture)

    return capture