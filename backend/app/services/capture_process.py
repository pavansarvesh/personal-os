from app.models.capture import Capture, CaptureStatus
from app.services.capture_analyzer import analyze_capture
from app.services.capture_executor import execute_analysis
from sqlmodel import Session


def process_capture(
    session: Session,
    capture: Capture,
) -> Capture:

    result = analyze_capture(capture)

    execute_analysis(
        session=session,
        result=result,
    )

    capture.status = CaptureStatus.processed

    session.add(capture)
    session.commit()
    session.refresh(capture)

    return capture
