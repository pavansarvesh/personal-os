from fastapi import APIRouter
from app.services.gemini_provider import GeminiProvider

router = APIRouter(prefix="/health/ai", tags=["AIHealth"])

@router.get("/")
def check_ai_health():
    provider = GeminiProvider()
    response = provider.generate("Respond only OK")
    return{
        "provider" : "Gemini",
        "response": response
    }