from app.models.capture import Capture
from app.schemas.analysis import AnalysisResult
from app.services.ai_capture import AICaptureAnalyzer

analyzer = AICaptureAnalyzer()


def analyze_capture(capture: Capture) -> AnalysisResult:
    return analyzer.analyze(capture)
