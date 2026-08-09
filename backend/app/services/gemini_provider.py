from app.core.config import settings
from google import genai
from google.genai.errors import ServerError


class GeminiProvider:
    def __init__(self):
        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)

    def generate(self, prompt: str) -> str:
        try:
            response = self.client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
            )
            return response.text
        except ServerError:
            raise RuntimeError("Gemini is temporarily unavailable.")
