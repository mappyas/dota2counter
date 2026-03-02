from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from routers import heroes, counters

load_dotenv()

app = FastAPI(
    title="DOTA2 Counter API",
    description="DOTA2のヒーローカウンター情報を提供するAPI",
    version="0.1.0",
)

cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(heroes.router)
app.include_router(counters.router)


@app.get("/")
async def root():
    return {"message": "DOTA2 Counter API", "docs": "/docs"}
