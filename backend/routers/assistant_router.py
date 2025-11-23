from fastapi import APIRouter, Body
from services.assistant_service import assistant_service

router = APIRouter(prefix="/assistant", tags=["assistant"])

@router.post("/analyze")
async def analyze_transcript(data: dict = Body(...)):
    transcript = data.get("transcript", "")
    return await assistant_service.analyze_transcript(transcript)
