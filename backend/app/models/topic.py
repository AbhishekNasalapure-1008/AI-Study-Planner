from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class TopicBase(BaseModel):
    subject_id: str
    name: str
    difficulty: int = Field(ge=1, le=5)  # 1-5 rating
    weight: int = Field(default=1)  # Topic weight/importance
    is_completed: bool = False

class TopicCreate(TopicBase):
    user_id: str

class Topic(TopicBase):
    id: str = Field(alias="_id")
    user_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
