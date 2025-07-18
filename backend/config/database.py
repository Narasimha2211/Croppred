from motor.motor_asyncio import AsyncIOMotorClient
import os

class Database:
    def __init__(self):
        # This is like your database address
        self.mongodb_url = "mongodb://localhost:27017"
        self.database_name = "croppred"
        self.client = None
        self.database = None
    
    async def connect(self):
        """Connect to MongoDB - like connecting to internet"""
        try:
            self.client = AsyncIOMotorClient(self.mongodb_url)
            self.database = self.client[self.database_name]
            # Test if connection works
            await self.client.admin.command('ping')
            print("✅ Connected to MongoDB!")
        except Exception as e:
            print(f"❌ Cannot connect to MongoDB: {e}")
    
    async def disconnect(self):
        """Disconnect from MongoDB"""
        if self.client:
            self.client.close()
            print("🔒 Disconnected from MongoDB")

# Create one database instance for whole app
database = Database()