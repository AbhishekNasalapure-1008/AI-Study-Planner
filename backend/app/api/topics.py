from fastapi import APIRouter, Depends, HTTPException
from app.models.topic import Topic, TopicCreate
from app.db.mongodb import get_database
from bson import ObjectId
from typing import List

router = APIRouter()

@router.post("/", response_model=Topic)
async def create_topic(topic: TopicCreate, db = Depends(get_database)):
    topic_dict = topic.model_dump()
    result = await db.topics.insert_one(topic_dict)
    topic_dict["_id"] = str(result.inserted_id)
    return topic_dict

@router.get("/", response_model=List[Topic])
async def get_topics(user_id: str, subject_id: str = None, db = Depends(get_database)):
    query = {"user_id": user_id}
    if subject_id:
        query["subject_id"] = subject_id
    
    topics = []
    cursor = db.topics.find(query)
    async for document in cursor:
        document["_id"] = str(document["_id"])
        topics.append(document)
    return topics

@router.patch("/{topic_id}", response_model=Topic)
async def update_topic(topic_id: str, updates: dict, db = Depends(get_database)):
    result = await db.topics.find_one_and_update(
        {"_id": ObjectId(topic_id)},
        {"$set": updates},
        return_document=True
    )
    if result:
        result["_id"] = str(result["_id"])
        return result
    raise HTTPException(status_code=404, detail="Topic not found")

@router.delete("/{topic_id}")
async def delete_topic(topic_id: str, db = Depends(get_database)):
    result = await db.topics.delete_one({"_id": ObjectId(topic_id)})
    if result.deleted_count:
        return {"message": "Topic deleted"}
    raise HTTPException(status_code=404, detail="Topic not found")
