from fastapi import APIRouter, Body
from services.report_service import report_service

router = APIRouter(prefix="/reports", tags=["reports"])

@router.post("/generate")
async def generate_report(data: dict = Body(...)):
    transcript = data.get("transcript", "")
    return await report_service.generate_report(transcript)
