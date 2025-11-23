from fastapi import APIRouter, UploadFile, File, Form
from services.protocol_service import protocol_service

router = APIRouter(prefix="/protocols", tags=["protocols"])

@router.post("/upload")
async def upload_protocol(file: UploadFile = File(...)):
    return await protocol_service.upload_protocol(file)

@router.get("/search")
async def search_protocol(query: str):
    results = await protocol_service.search_protocol(query)
    return {"results": results}
