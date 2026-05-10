from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class SubjectBase(BaseModel):
    name: str
    description: Optional[str] = None
    color: Optional[str] = "#3b82f6"  # Default blue

class SubjectCreate(SubjectBase):
    user_id: str

class Subject(SubjectBase):
    id: str = Field(alias="_id")
    user_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
