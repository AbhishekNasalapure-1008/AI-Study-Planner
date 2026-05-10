from fastapi import APIRouter, Depends, HTTPException, Body
from app.models.subject import Subject, SubjectCreate
from app.db.mongodb import get_database
from bson import ObjectId
from typing import List

router = APIRouter()

@router.post("/", response_model=Subject)
async def create_subject(subject: SubjectCreate, db = Depends(get_database)):
    subject_dict = subject.model_dump()
    result = await db.subjects.insert_one(subject_dict)
    subject_dict["_id"] = str(result.inserted_id)
    return subject_dict

@router.get("/", response_model=List[Subject])
async def get_subjects(user_id: str, db = Depends(get_database)):
    subjects = []
    cursor = db.subjects.find({"user_id": user_id})
    async for document in cursor:
        document["_id"] = str(document["_id"])
        subjects.append(document)
    return subjects

@router.get("/{subject_id}", response_model=Subject)
async def get_subject(subject_id: str, db = Depends(get_database)):
    document = await db.subjects.find_one({"_id": ObjectId(subject_id)})
    if document:
        document["_id"] = str(document["_id"])
        return document
    raise HTTPException(status_code=404, detail="Subject not found")

@router.delete("/{subject_id}")
async def delete_subject(subject_id: str, db = Depends(get_database)):
    result = await db.subjects.delete_one({"_id": ObjectId(subject_id)})
    if result.deleted_count:
        return {"message": "Subject deleted"}
    raise HTTPException(status_code=404, detail="Subject not found")
