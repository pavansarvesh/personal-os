from app.core.config import settings
from google import genai
from google.genai.errors import ServerError


class GeminiUnavailableError(RuntimeError):
    """Raised when Gemini cannot serve a request temporarily."""


class GeminiProvider:
    def __init__(self):
        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)

    def generate(self, prompt: str) -> str:
        try:
            response = self.client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
            )
            if response.text is None:
                raise RuntimeError("Gemini returned an empty response.")
            return response.text
        except ServerError as exc:
            raise GeminiUnavailableError(
                "Gemini is temporarily unavailable."
            ) from exc
