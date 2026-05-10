from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Study Planner"
    MONGODB_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "ai_study_planner"
    GEMINI_API_KEY: str = ""
    FIREBASE_PROJECT_ID: str = ""

    class Config:
        env_file = ".env"

@lru_cache()
def get_settings():
    return Settings()
