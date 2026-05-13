from fastapi import APIRouter, HTTPException, Depends, Cookie, Header
from pydantic import BaseModel
from datetime import datetime, timezone
from motor.motor_asyncio import AsyncIOMotorClient
from typing import Optional
import os

router = APIRouter(prefix="/user")

# MongoDB setup
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Dependency to get current user
async def get_current_user_id(
    session_token: str = Cookie(None),
    authorization: str = Header(None)
) -> str:
    """Get current user ID from session token"""
    token = session_token
    if not token and authorization:
        token = authorization.replace("Bearer ", "")
    
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    session_doc = await db.user_sessions.find_one(
        {"session_token": token},
        {"_id": 0}
    )
    
    if not session_doc:
        raise HTTPException(status_code=401, detail="Invalid session")
    
    # Check expiry
    expires_at = session_doc["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    
    if expires_at < datetime.now(timezone.utc):
        raise HTTPException(status_code=401, detail="Session expired")
    
    return session_doc["user_id"]

@router.get("/bookings")
async def get_user_bookings(user_id: str = Depends(get_current_user_id)):
    """Get all bookings for current user"""
    # Get user's trip requests from tripLeads that match their email
    user = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    if not user:
        return []
    
    # Find trips submitted by this user (match by phone or email)
    # For now, return empty array since we store trips anonymously
    # In production, you'd link trips to user accounts
    return []

@router.get("/wishlist")
async def get_user_wishlist(user_id: str = Depends(get_current_user_id)):
    """Get user's wishlist"""
    wishlist_items = await db.wishlists.find(
        {"user_id": user_id},
        {"_id": 0}
    ).to_list(100)
    
    return wishlist_items

class WishlistItem(BaseModel):
    destination: str
    image: str

@router.post("/wishlist")
async def add_to_wishlist(
    item: WishlistItem,
    user_id: str = Depends(get_current_user_id)
):
    """Add destination to wishlist"""
    wishlist_doc = {
        "user_id": user_id,
        "destination": item.destination,
        "image": item.image,
        "added_at": datetime.now(timezone.utc)
    }
    
    # Check if already in wishlist
    existing = await db.wishlists.find_one({
        "user_id": user_id,
        "destination": item.destination
    })
    
    if existing:
        raise HTTPException(status_code=400, detail="Already in wishlist")
    
    await db.wishlists.insert_one(wishlist_doc)
    return {"message": "Added to wishlist"}

@router.delete("/wishlist/{destination}")
async def remove_from_wishlist(
    destination: str,
    user_id: str = Depends(get_current_user_id)
):
    """Remove destination from wishlist"""
    result = await db.wishlists.delete_one({
        "user_id": user_id,
        "destination": destination
    })
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found in wishlist")
    
    return {"message": "Removed from wishlist"}
