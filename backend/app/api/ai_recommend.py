from fastapi import APIRouter
from app.services.ai_prioritization import AIPrioritizer

router = APIRouter(prefix="/ai/recommend", tags=["AIRecommend"])

tasks = [
    {
        "title": "Build Dashboard",
        "score": 200,
    },
    {
        "title": "Apply Internship",
        "score": 250,
    },
]

@router.get("/")
def get_ai_recommendation():
    prioritizer = AIPrioritizer()
    return prioritizer.recommend(tasks)
