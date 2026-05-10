from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import get_settings
from app.db.mongodb import connect_to_mongo, close_mongo_connection
from app.api import subjects, topics
from contextlib import asynccontextmanager

settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_to_mongo()
    yield
    await close_mongo_connection()

app = FastAPI(title=settings.PROJECT_NAME, lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(subjects.router, prefix="/api/subjects", tags=["subjects"])
app.include_router(topics.router, prefix="/api/topics", tags=["topics"])

@app.get("/")
async def root():
    return {"message": "Welcome to the AI Study Planner API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
