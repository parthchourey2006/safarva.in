from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from database import get_db

router = APIRouter(prefix="/settings")

class SiteSettings(BaseModel):
    phone: str
    email: str
    location: str
    popularDestinations: List[str]

@router.get("/")
async def get_settings():
    """Get site settings"""
    db = get_db()
    
    # Try to get from database first
    settings = await db.site_settings.find_one({}, {"_id": 0})
    
    if not settings:
        # Return default settings
        return {
            "phone": "+91 98765 43210",
            "email": "info@travelind.in",
            "location": "New Delhi, India",
            "popularDestinations": ["Kedarnath", "Varanasi", "Tirupati", "Ayodhya"]
        }
    
    return settings

@router.post("/")
async def update_settings(settings: SiteSettings):
    """Update site settings"""
    db = get_db()
    
    # Update or insert settings
    await db.site_settings.update_one(
        {},
        {"$set": settings.dict()},
        upsert=True
    )
    
    return {"message": "Settings updated successfully"}
