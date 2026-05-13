from motor.motor_asyncio import AsyncIOMotorClient
import os

# MongoDB connection - singleton pattern
_db = None

def get_db():
    global _db
    if _db is None:
        mongo_url = os.environ.get('MONGO_URL')
        db_name = os.environ.get('DB_NAME')
        if not mongo_url or not db_name:
            raise RuntimeError("MONGO_URL and DB_NAME must be set")
        client = AsyncIOMotorClient(mongo_url)
        _db = client[db_name]
    return _db
