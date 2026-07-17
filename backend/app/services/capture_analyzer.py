from app.models.capture import Capture
from app.schemas.analysis import AnalysisResult, AnalysisType


def analyze_capture(capture: Capture) -> AnalysisResult:
    text = capture.content.lower()

    if "assignment" in text or "submit" in text or "deadline" in text:
        return AnalysisResult(
            type=AnalysisType.task,
            title="Assignment",
            description=capture.content,
            priority=8,
            confidence=0.95,
        )

    if (
        "meeting" in text
        or "meet" in text
        or "interview" in text
        or "placement drive" in text
    ):
        return AnalysisResult(
            type=AnalysisType.calendar,
            title="Meeting/Event",
            description=capture.content,
            confidence=0.90,
        )

    if (
        "remind"
        in text
        or "remember"
        in text
        or "don't forget"
        in text
    ):
        return AnalysisResult(
            type=AnalysisType.reminder,
            title="Reminder",
            description=capture.content,
            confidence=0.90,
        )

    if (
        "project"
        in text
        or "milestone"
        in text
        or "update"
        in text
    ):
        return AnalysisResult(
            type=AnalysisType.project,
            title="Project Update",
            description=capture.content,
            confidence=0.85,
        )

    return AnalysisResult(
        type=AnalysisType.ignore,
        confidence=1.0,
    )