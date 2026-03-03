from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import bcrypt
import jwt

# Load environment variables
load_dotenv()

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', os.environ.get('MONGODB_URI', ''))
db_name = os.environ.get('DB_NAME', 'evs_services')
client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

# JWT Config
JWT_SECRET = os.environ.get('JWT_SECRET', 'evs-services-secret-key-2024')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24

# Create the main app
app = FastAPI(title="EVS Services API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

security = HTTPBearer()

# ============ MODELS ============

class UserBase(BaseModel):
    email: EmailStr
    company_name: str
    contact_name: str
    phone: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    model_config = ConfigDict(extra="ignore")
    id: str
    created_at: str
    is_active: bool = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class ContactRequest(BaseModel):
    first_name: str
    last_name: str
    company: str
    email: EmailStr
    phone: str
    sector: str
    message: str

class ContactResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    first_name: str
    last_name: str
    company: str
    email: str
    phone: str
    sector: str
    message: str
    created_at: str
    status: str = "new"

class DocumentCreate(BaseModel):
    title: str
    document_type: str  # contract, quote, invoice
    file_data: str  # base64 encoded
    file_name: str

class DocumentResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    user_id: str
    title: str
    document_type: str
    file_name: str
    created_at: str

class PhotoCreate(BaseModel):
    title: str
    description: Optional[str] = None
    location: str
    image_data: str  # base64 encoded
    intervention_date: str

class PhotoResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    user_id: str
    title: str
    description: Optional[str] = None
    location: str
    image_url: str
    intervention_date: str
    created_at: str

# ============ AUTH HELPERS ============

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRATION_HOURS),
        "iat": datetime.now(timezone.utc)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id = payload.get("sub")
        if not user_id:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        user = await db.users.find_one({"id": user_id}, {"_id": 0, "password": 0})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# ============ AUTH ROUTES ============

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = str(uuid.uuid4())
    user_doc = {
        "id": user_id,
        "email": user_data.email,
        "company_name": user_data.company_name,
        "contact_name": user_data.contact_name,
        "phone": user_data.phone,
        "password": hash_password(user_data.password),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "is_active": True
    }
    
    await db.users.insert_one(user_doc)
    
    token = create_token(user_id)
    user_response = UserResponse(
        id=user_id,
        email=user_data.email,
        company_name=user_data.company_name,
        contact_name=user_data.contact_name,
        phone=user_data.phone,
        created_at=user_doc["created_at"],
        is_active=True
    )
    
    return TokenResponse(access_token=token, user=user_response)

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not user.get("is_active", True):
        raise HTTPException(status_code=401, detail="Account disabled")
    
    token = create_token(user["id"])
    user_response = UserResponse(
        id=user["id"],
        email=user["email"],
        company_name=user["company_name"],
        contact_name=user["contact_name"],
        phone=user.get("phone"),
        created_at=user["created_at"],
        is_active=user.get("is_active", True)
    )
    
    return TokenResponse(access_token=token, user=user_response)

@api_router.get("/auth/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return UserResponse(**current_user)

# ============ CONTACT ROUTES ============

@api_router.post("/contact", response_model=ContactResponse)
async def submit_contact(contact: ContactRequest):
    contact_id = str(uuid.uuid4())
    contact_doc = {
        "id": contact_id,
        **contact.model_dump(),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "status": "new"
    }
    
    await db.contacts.insert_one(contact_doc)
    if "_id" in contact_doc:
        del contact_doc["_id"]
    
    return ContactResponse(**contact_doc)

@api_router.get("/contacts", response_model=List[ContactResponse])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    return [ContactResponse(**c) for c in contacts]

# ============ DOCUMENTS ROUTES ============

@api_router.post("/documents", response_model=DocumentResponse)
async def create_document(doc: DocumentCreate, current_user: dict = Depends(get_current_user)):
    doc_id = str(uuid.uuid4())
    
    doc_record = {
        "id": doc_id,
        "user_id": current_user["id"],
        "title": doc.title,
        "document_type": doc.document_type,
        "file_name": doc.file_name,
        "file_data": doc.file_data,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.documents.insert_one(doc_record)
    
    return DocumentResponse(
        id=doc_id,
        user_id=current_user["id"],
        title=doc.title,
        document_type=doc.document_type,
        file_name=doc.file_name,
        created_at=doc_record["created_at"]
    )

@api_router.get("/documents", response_model=List[DocumentResponse])
async def get_documents(current_user: dict = Depends(get_current_user)):
    docs = await db.documents.find(
        {"user_id": current_user["id"]}, 
        {"_id": 0, "file_data": 0}
    ).to_list(1000)
    return [DocumentResponse(**d) for d in docs]

@api_router.get("/documents/{doc_id}")
async def get_document(doc_id: str, current_user: dict = Depends(get_current_user)):
    doc = await db.documents.find_one(
        {"id": doc_id, "user_id": current_user["id"]},
        {"_id": 0}
    )
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return doc

@api_router.delete("/documents/{doc_id}")
async def delete_document(doc_id: str, current_user: dict = Depends(get_current_user)):
    result = await db.documents.delete_one({"id": doc_id, "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Document not found")
    return {"message": "Document deleted"}

# ============ PHOTOS ROUTES ============

@api_router.post("/photos", response_model=PhotoResponse)
async def create_photo(photo: PhotoCreate, current_user: dict = Depends(get_current_user)):
    photo_id = str(uuid.uuid4())
    
    photo_record = {
        "id": photo_id,
        "user_id": current_user["id"],
        "title": photo.title,
        "description": photo.description,
        "location": photo.location,
        "image_data": photo.image_data,
        "intervention_date": photo.intervention_date,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.photos.insert_one(photo_record)
    
    return PhotoResponse(
        id=photo_id,
        user_id=current_user["id"],
        title=photo.title,
        description=photo.description,
        location=photo.location,
        image_url=f"/api/photos/{photo_id}/image",
        intervention_date=photo.intervention_date,
        created_at=photo_record["created_at"]
    )

@api_router.get("/photos", response_model=List[PhotoResponse])
async def get_photos(current_user: dict = Depends(get_current_user)):
    photos = await db.photos.find(
        {"user_id": current_user["id"]},
        {"_id": 0, "image_data": 0}
    ).to_list(1000)
    
    return [PhotoResponse(
        **{**p, "image_url": f"/api/photos/{p['id']}/image"}
    ) for p in photos]

@api_router.get("/photos/{photo_id}/image")
async def get_photo_image(photo_id: str, current_user: dict = Depends(get_current_user)):
    photo = await db.photos.find_one(
        {"id": photo_id, "user_id": current_user["id"]},
        {"_id": 0, "image_data": 1}
    )
    if not photo:
        raise HTTPException(status_code=404, detail="Photo not found")
    
    return {"image_data": photo.get("image_data", "")}

@api_router.delete("/photos/{photo_id}")
async def delete_photo(photo_id: str, current_user: dict = Depends(get_current_user)):
    result = await db.photos.delete_one({"id": photo_id, "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Photo not found")
    return {"message": "Photo deleted"}

# ============ HEALTH CHECK ============

@api_router.get("/")
async def root():
    return {"message": "EVS Services API", "status": "healthy"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}

# Include the router in the main app
app.include_router(api_router)

# CORS Configuration
origins = os.environ.get('CORS_ORIGINS', '*').split(',')
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

# For running with: uvicorn main:app
if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
