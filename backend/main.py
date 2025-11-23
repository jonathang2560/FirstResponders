from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import protocol_router, assistant_router, report_router

app = FastAPI(title="Respondr API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(protocol_router.router)
app.include_router(assistant_router.router)
app.include_router(report_router.router)

@app.get("/")
def read_root():
    return {"message": "Respondr Backend Online"}
