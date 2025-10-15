import asyncio
import sys
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timezone
import bcrypt
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

async def seed_database():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    print("Clearing existing data...")
    await db.users.delete_many({})
    await db.projects.delete_many({})
    await db.media.delete_many({})
    await db.notes.delete_many({})
    await db.contacts.delete_many({})
    
    print("Creating admin user...")
    admin_user = {
        "id": "admin-001",
        "email": "admin@aerialvision.com",
        "name": "Admin User",
        "password": hash_password("admin123"),
        "role": "admin",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.users.insert_one(admin_user)
    
    print("Creating demo client users...")
    demo_users = [
        {
            "id": "client-001",
            "email": "john@example.com",
            "name": "John Smith",
            "password": hash_password("demo123"),
            "role": "client",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "client-002",
            "email": "sarah@example.com",
            "name": "Sarah Johnson",
            "password": hash_password("demo123"),
            "role": "client",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.users.insert_many(demo_users)
    
    print("Creating demo projects...")
    projects = [
        {
            "id": "project-001",
            "client_id": "client-001",
            "title": "Luxury Estate - Beverly Hills",
            "description": "Aerial photography and videography for luxury real estate listing in Beverly Hills. Includes 4K video tour and high-resolution photos.",
            "status": "Ready",
            "cover_image": "https://images.unsplash.com/photo-1599875140968-b4e3c63d6cd2",
            "luma_embed_url": "https://lumalabs.ai/embed/f0b0732d-7325-48ee-b36f-553dd9c36728?mode=sparkles&background=%23ffffff&color=%23000000&showTitle=true&loadBg=true&logoPosition=bottom-left&infoPosition=bottom-right&cinematicVideo=undefined&showMenu=false",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "project-002",
            "client_id": "client-001",
            "title": "Commercial Property - Downtown LA",
            "description": "Aerial photography for commercial property development. Progress documentation and marketing materials.",
            "status": "Proofing",
            "cover_image": "https://images.unsplash.com/photo-1668883738061-e46019b0b9fe",
            "luma_embed_url": None,
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "project-003",
            "client_id": "client-002",
            "title": "Wedding Event - Malibu Beach",
            "description": "FPV drone footage and aerial cinematography for beach wedding. Cinematic highlights and full ceremony coverage.",
            "status": "Active",
            "cover_image": "https://images.unsplash.com/photo-1635111031688-9b13c0125d12",
            "luma_embed_url": None,
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.projects.insert_many(projects)
    
    print("Creating demo media...")
    media_items = [
        # Project 1 - Photos
        {
            "id": "media-001",
            "project_id": "project-001",
            "type": "photo",
            "url": "https://images.unsplash.com/photo-1599875140968-b4e3c63d6cd2",
            "filename": "luxury-estate-aerial-001.jpg",
            "thumbnail": "https://images.unsplash.com/photo-1599875140968-b4e3c63d6cd2",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "media-002",
            "project_id": "project-001",
            "type": "photo",
            "url": "https://images.unsplash.com/photo-1635111082117-7110a59d1032",
            "filename": "luxury-estate-aerial-002.jpg",
            "thumbnail": "https://images.unsplash.com/photo-1635111082117-7110a59d1032",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "media-003",
            "project_id": "project-001",
            "type": "photo",
            "url": "https://images.unsplash.com/photo-1676828390434-6ae9782fd194",
            "filename": "luxury-estate-pool-view.jpg",
            "thumbnail": "https://images.unsplash.com/photo-1676828390434-6ae9782fd194",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        # Project 1 - Videos
        {
            "id": "media-004",
            "project_id": "project-001",
            "type": "video",
            "url": "https://images.pexels.com/photos/7937294/pexels-photo-7937294.jpeg",
            "filename": "luxury-estate-tour-4k.mp4",
            "thumbnail": "https://images.pexels.com/photos/7937294/pexels-photo-7937294.jpeg",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        # Project 2 - Photos
        {
            "id": "media-005",
            "project_id": "project-002",
            "type": "photo",
            "url": "https://images.unsplash.com/photo-1668883738061-e46019b0b9fe",
            "filename": "commercial-building-001.jpg",
            "thumbnail": "https://images.unsplash.com/photo-1668883738061-e46019b0b9fe",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "media-006",
            "project_id": "project-002",
            "type": "photo",
            "url": "https://images.unsplash.com/photo-1640620882713-1e3cbf1e9807",
            "filename": "commercial-area-aerial.jpg",
            "thumbnail": "https://images.unsplash.com/photo-1640620882713-1e3cbf1e9807",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        # Project 3 - Photos
        {
            "id": "media-007",
            "project_id": "project-003",
            "type": "photo",
            "url": "https://images.unsplash.com/photo-1635111031688-9b13c0125d12",
            "filename": "wedding-venue-aerial.jpg",
            "thumbnail": "https://images.unsplash.com/photo-1635111031688-9b13c0125d12",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "media-008",
            "project_id": "project-003",
            "type": "video",
            "url": "https://images.unsplash.com/photo-1617014597382-c6c007813702",
            "filename": "wedding-ceremony-fpv.mp4",
            "thumbnail": "https://images.unsplash.com/photo-1617014597382-c6c007813702",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.media.insert_many(media_items)
    
    print("Creating demo notes...")
    notes = [
        {
            "id": "note-001",
            "project_id": "project-001",
            "user_id": "client-001",
            "user_name": "John Smith",
            "content": "The aerial shots look amazing! Can we get a few more angles of the pool area?",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "note-002",
            "project_id": "project-001",
            "user_id": "admin-001",
            "user_name": "Admin User",
            "content": "Absolutely! I'll schedule another flight this week to capture additional pool angles. The 3D Luma scan is also ready for viewing in the 3D tab.",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "note-003",
            "project_id": "project-002",
            "user_id": "client-001",
            "user_name": "John Smith",
            "content": "These look great! Ready to approve for final delivery.",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.notes.insert_many(notes)
    
    print("\n✅ Database seeded successfully!")
    print("\nDemo Login Credentials:")
    print("=" * 50)
    print("Admin:")
    print("  Email: admin@aerialvision.com")
    print("  Password: admin123")
    print("\nClient 1:")
    print("  Email: john@example.com")
    print("  Password: demo123")
    print("\nClient 2:")
    print("  Email: sarah@example.com")
    print("  Password: demo123")
    print("=" * 50)
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
