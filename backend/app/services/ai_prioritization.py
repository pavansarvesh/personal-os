from pydantic import BaseModel
from app.services.gemini_provider import GeminiProvider

class AIRecommendation(BaseModel):

    summary: str
    recommendations: list[str]

class AIPrioritizer:

    def __init__(self):
        self.provider = GeminiProvider()

    def recommend(self, tasks):
        prompt = f"""
        You are an executive assistant.

        Analyze these tasks.

        Return:
        1. A short summary.
        2. Top 3 recommendations.

        Tasks:
        {tasks}
        """
        return self.provider.generate(prompt)