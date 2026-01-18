from fastapi import FastAPI, APIRouter, HTTPException, Depends, UploadFile, File, Form, Query, Request, status
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, or_, and_, update, delete
from typing import List, Optional
from datetime import datetime, timedelta
from pathlib import Path
from dotenv import load_dotenv
import logging
from pydantic import BaseModel, EmailStr
import uuid

# Load environment
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Import models and core
from app.core.database import get_db, init_db
from app.core.security import get_password_hash, verify_password, create_access_token, generate_otp, send_otp_sms
from app.core.deps import get_current_user, get_optional_user
from app.core.config import settings
from app.models import User, Pet, Reel, ReelComment, ReelLike, Favorite, Conversation, Message, UserSettings
from app.utils.file_handler import save_images, save_video_with_thumbnail

# Create FastAPI app
app = FastAPI(title="Mukshi Pet Marketplace API")

# Create API router with /api prefix
api_router = APIRouter(prefix="/api")

# ==================== Pydantic Schemas ====================

class ApiResponse(BaseModel):
    success: bool
    data: Optional[dict] = None
    message: str
    errors: Optional[dict] = None

class RegisterRequest(BaseModel):
    phone: str
    name: str
    email: Optional[EmailStr] = None
    password: str

class VerifyOTPRequest(BaseModel):
    phone: str
    otp: str

class LoginRequest(BaseModel):
    phone: str
    password: str

class ResendOTPRequest(BaseModel):
    phone: str

class UserResponse(BaseModel):
    id: str
    phone: str
    name: str
    email: Optional[str]
    avatar: Optional[str]
    verified: bool
    premium: bool
    verified_seller: bool
    rating: int
    total_sales: int
    active_listings: int
    bio: Optional[str]
    city: Optional[str]
    state: Optional[str]
    created_at: datetime

class PetResponse(BaseModel):
    id: str
    name: str
    category: str
    breed: str
    age: str
    gender: str
    price: int
    location: str
    city: Optional[str]
    images: List[str]
    description: str
    vaccinated: bool
    certified: bool
    featured: bool
    status: str
    views: int
    seller: UserResponse
    created_at: datetime

class ReelResponse(BaseModel):
    id: str
    video_url: str
    thumbnail_url: str
    caption: Optional[str]
    category: Optional[str]
    likes: int
    comments_count: int
    shares: int
    views: int
    user: UserResponse
    liked_by_current_user: bool = False
    created_at: datetime

# ==================== Auth Routes ====================

@api_router.post("/auth/register")
async def register(
    data: RegisterRequest,
    db: AsyncSession = Depends(get_db)
):
    """Register new user and send OTP"""
    try:
        # Check if phone exists
        result = await db.execute(select(User).where(User.phone == data.phone))
        if result.scalar_one_or_none():
            return ApiResponse(
                success=False,
                message="Phone number already registered",
                errors={"phone": "Already exists"}
            )
        
        # Check if email exists
        if data.email:
            result = await db.execute(select(User).where(User.email == data.email))
            if result.scalar_one_or_none():
                return ApiResponse(
                    success=False,
                    message="Email already registered",
                    errors={"email": "Already exists"}
                )
        
        # Create user
        otp = generate_otp()
        user = User(
            phone=data.phone,
            name=data.name,
            email=data.email,
            password_hash=get_password_hash(data.password),
            otp=otp,
            otp_expiry=datetime.utcnow() + timedelta(minutes=settings.OTP_EXPIRY_MINUTES),
            verified=False
        )
        
        db.add(user)
        await db.commit()
        
        # Send OTP
        send_otp_sms(data.phone, otp)
        
        return ApiResponse(
            success=True,
            message=f"OTP sent to {data.phone}. Please verify to complete registration.",
            data={"phone": data.phone, "otp_sent": True}
        )
    
    except Exception as e:
        logging.error(f"Registration error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Registration failed",
            errors={"error": str(e)}
        )

@api_router.post("/auth/login")
async def login(
    data: LoginRequest,
    db: AsyncSession = Depends(get_db)
):
    """Login user and send OTP"""
    try:
        result = await db.execute(select(User).where(User.phone == data.phone))
        user = result.scalar_one_or_none()
        
        if not user or not verify_password(data.password, user.password_hash):
            return ApiResponse(
                success=False,
                message="Invalid phone number or password",
                errors={"auth": "Invalid credentials"}
            )
        
        # Generate and send OTP
        otp = generate_otp()
        user.otp = otp
        user.otp_expiry = datetime.utcnow() + timedelta(minutes=settings.OTP_EXPIRY_MINUTES)
        await db.commit()
        
        send_otp_sms(data.phone, otp)
        
        return ApiResponse(
            success=True,
            message=f"OTP sent to {data.phone}",
            data={"phone": data.phone, "otp_sent": True}
        )
    
    except Exception as e:
        logging.error(f"Login error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Login failed",
            errors={"error": str(e)}
        )

@api_router.post("/auth/verify-otp")
async def verify_otp(
    data: VerifyOTPRequest,
    db: AsyncSession = Depends(get_db)
):
    """Verify OTP and return JWT token"""
    try:
        result = await db.execute(select(User).where(User.phone == data.phone))
        user = result.scalar_one_or_none()
        
        if not user:
            return ApiResponse(
                success=False,
                message="User not found",
                errors={"phone": "Not registered"}
            )
        
        # Check OTP
        if not user.otp or user.otp != data.otp:
            return ApiResponse(
                success=False,
                message="Invalid OTP",
                errors={"otp": "Incorrect OTP"}
            )
        
        # Check expiry
        if user.otp_expiry < datetime.utcnow():
            return ApiResponse(
                success=False,
                message="OTP expired",
                errors={"otp": "Expired. Request new OTP"}
            )
        
        # Mark as verified and clear OTP
        user.verified = True
        user.otp = None
        user.otp_expiry = None
        await db.commit()
        
        # Generate JWT token
        token = create_access_token(data={"sub": str(user.id)})
        
        return ApiResponse(
            success=True,
            message="Login successful",
            data={
                "token": token,
                "user": {
                    "id": str(user.id),
                    "phone": user.phone,
                    "name": user.name,
                    "email": user.email,
                    "verified": user.verified
                }
            }
        )
    
    except Exception as e:
        logging.error(f"OTP verification error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Verification failed",
            errors={"error": str(e)}
        )

@api_router.post("/auth/resend-otp")
async def resend_otp(
    data: ResendOTPRequest,
    db: AsyncSession = Depends(get_db)
):
    """Resend OTP"""
    try:
        result = await db.execute(select(User).where(User.phone == data.phone))
        user = result.scalar_one_or_none()
        
        if not user:
            return ApiResponse(
                success=False,
                message="User not found",
                errors={"phone": "Not registered"}
            )
        
        # Generate new OTP
        otp = generate_otp()
        user.otp = otp
        user.otp_expiry = datetime.utcnow() + timedelta(minutes=settings.OTP_EXPIRY_MINUTES)
        await db.commit()
        
        send_otp_sms(data.phone, otp)
        
        return ApiResponse(
            success=True,
            message="New OTP sent",
            data={"otp_sent": True}
        )
    
    except Exception as e:
        return ApiResponse(
            success=False,
            message="Failed to resend OTP",
            errors={"error": str(e)}
        )

@api_router.get("/auth/me")
async def get_me(current_user: User = Depends(get_current_user)):
    """Get current user info"""
    return ApiResponse(
        success=True,
        message="User info retrieved",
        data={
            "id": str(current_user.id),
            "phone": current_user.phone,
            "name": current_user.name,
            "email": current_user.email,
            "avatar": current_user.avatar,
            "verified": current_user.verified,
            "premium": current_user.premium,
            "verified_seller": current_user.verified_seller,
            "rating": current_user.rating,
            "total_sales": current_user.total_sales,
            "active_listings": current_user.active_listings,
            "bio": current_user.bio,
            "city": current_user.city,
            "state": current_user.state
        }
    )

# ==================== Pet Routes ====================

@api_router.get("/pets")
async def get_pets(
    category: Optional[str] = None,
    search: Optional[str] = None,
    city: Optional[str] = None,
    min_price: Optional[int] = None,
    max_price: Optional[int] = None,
    skip: int = 0,
    limit: int = 20,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user)
):
    """Get all pets with filters"""
    try:
        query = select(Pet, User).join(User, Pet.seller_id == User.id).where(Pet.status == "active")
        
        if category:
            query = query.where(Pet.category == category.lower())
        
        if search:
            query = query.where(
                or_(
                    Pet.name.ilike(f"%{search}%"),
                    Pet.breed.ilike(f"%{search}%"),
                    Pet.description.ilike(f"%{search}%")
                )
            )
        
        if city:
            query = query.where(Pet.city.ilike(f"%{city}%"))
        
        if min_price is not None:
            query = query.where(Pet.price >= min_price)
        
        if max_price is not None:
            query = query.where(Pet.price <= max_price)
        
        query = query.order_by(Pet.created_at.desc()).offset(skip).limit(limit)
        
        result = await db.execute(query)
        rows = result.all()
        
        # Get favorited pets for current user
        favorited_ids = set()
        if current_user:
            fav_result = await db.execute(
                select(Favorite.pet_id).where(Favorite.user_id == current_user.id)
            )
            favorited_ids = {str(fav.pet_id) for fav in fav_result.scalars().all()}
        
        pets_data = []
        for pet, seller in rows:
            pets_data.append({
                "id": str(pet.id),
                "name": pet.name,
                "category": pet.category,
                "breed": pet.breed,
                "age": pet.age,
                "gender": pet.gender,
                "price": pet.price,
                "location": pet.location,
                "city": pet.city,
                "images": pet.images,
                "description": pet.description,
                "vaccinated": pet.vaccinated,
                "certified": pet.certified,
                "featured": pet.featured,
                "status": pet.status,
                "views": pet.views,
                "is_favorited": str(pet.id) in favorited_ids,
                "seller": {
                    "id": str(seller.id),
                    "name": seller.name,
                    "avatar": seller.avatar,
                    "verified": seller.verified_seller,
                    "premium": seller.premium,
                    "rating": seller.rating / 10.0 if seller.rating else 0,
                    "total_sales": seller.total_sales
                },
                "created_at": pet.created_at.isoformat()
            })
        
        return ApiResponse(
            success=True,
            message="Pets retrieved successfully",
            data={"pets": pets_data, "count": len(pets_data)}
        )
    
    except Exception as e:
        logging.error(f"Get pets error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Failed to fetch pets",
            errors={"error": str(e)}
        )

@api_router.get("/pets/{pet_id}")
async def get_pet(
    pet_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user)
):
    """Get single pet details"""
    try:
        result = await db.execute(
            select(Pet, User).join(User, Pet.seller_id == User.id).where(Pet.id == pet_id)
        )
        row = result.one_or_none()
        
        if not row:
            return ApiResponse(
                success=False,
                message="Pet not found",
                errors={"pet": "Not found"}
            )
        
        pet, seller = row
        
        # Increment views
        pet.views += 1
        await db.commit()
        
        # Check if favorited
        is_favorited = False
        if current_user:
            fav_result = await db.execute(
                select(Favorite).where(
                    and_(Favorite.user_id == current_user.id, Favorite.pet_id == pet.id)
                )
            )
            is_favorited = fav_result.scalar_one_or_none() is not None
        
        pet_data = {
            "id": str(pet.id),
            "name": pet.name,
            "category": pet.category,
            "breed": pet.breed,
            "age": pet.age,
            "gender": pet.gender,
            "price": pet.price,
            "location": pet.location,
            "city": pet.city,
            "images": pet.images,
            "description": pet.description,
            "vaccinated": pet.vaccinated,
            "certified": pet.certified,
            "featured": pet.featured,
            "status": pet.status,
            "views": pet.views,
            "is_favorited": is_favorited,
            "seller": {
                "id": str(seller.id),
                "name": seller.name,
                "avatar": seller.avatar,
                "verified": seller.verified_seller,
                "premium": seller.premium,
                "rating": seller.rating / 10.0 if seller.rating else 0,
                "total_sales": seller.total_sales,
                "created_at": seller.created_at.isoformat()
            },
            "created_at": pet.created_at.isoformat()
        }
        
        return ApiResponse(
            success=True,
            message="Pet details retrieved",
            data={"pet": pet_data}
        )
    
    except Exception as e:
        logging.error(f"Get pet error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Failed to fetch pet",
            errors={"error": str(e)}
        )

@api_router.post("/pets")
async def create_pet(
    name: str = Form(...),
    category: str = Form(...),
    breed: str = Form(...),
    age: str = Form(...),
    gender: str = Form(...),
    price: int = Form(...),
    location: str = Form(...),
    city: str = Form(None),
    description: str = Form(...),
    vaccinated: bool = Form(False),
    certified: bool = Form(False),
    images: List[UploadFile] = File(...),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Create new pet listing"""
    try:
        # Save images
        image_paths = await save_images(images)
        
        # Create pet
        pet = Pet(
            seller_id=current_user.id,
            name=name,
            category=category.lower(),
            breed=breed,
            age=age,
            gender=gender,
            price=price,
            location=location,
            city=city,
            description=description,
            vaccinated=vaccinated,
            certified=certified,
            images=image_paths,
            status="active"
        )
        
        db.add(pet)
        
        # Update user's active listings count
        current_user.active_listings += 1
        
        await db.commit()
        await db.refresh(pet)
        
        return ApiResponse(
            success=True,
            message="Pet listing created successfully",
            data={"pet_id": str(pet.id)}
        )
    
    except Exception as e:
        logging.error(f"Create pet error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Failed to create pet listing",
            errors={"error": str(e)}
        )

# ==================== Reel Routes ====================

@api_router.get("/reels")
async def get_reels(
    skip: int = 0,
    limit: int = 20,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user)
):
    """Get reels feed"""
    try:
        query = select(Reel, User).join(User, Reel.user_id == User.id).order_by(Reel.created_at.desc()).offset(skip).limit(limit)
        
        result = await db.execute(query)
        rows = result.all()
        
        # Get liked reels for current user
        liked_ids = set()
        if current_user:
            liked_result = await db.execute(
                select(ReelLike.reel_id).where(ReelLike.user_id == current_user.id)
            )
            liked_ids = {str(like.reel_id) for like in liked_result.scalars().all()}
        
        reels_data = []
        for reel, user in rows:
            reels_data.append({
                "id": str(reel.id),
                "video_url": reel.video_url,
                "thumbnail_url": reel.thumbnail_url,
                "caption": reel.caption,
                "category": reel.category,
                "likes": reel.likes,
                "comments_count": reel.comments_count,
                "shares": reel.shares,
                "views": reel.views,
                "liked_by_current_user": str(reel.id) in liked_ids,
                "user": {
                    "id": str(user.id),
                    "name": user.name,
                    "avatar": user.avatar,
                    "verified": user.verified_seller
                },
                "created_at": reel.created_at.isoformat()
            })
        
        return ApiResponse(
            success=True,
            message="Reels retrieved successfully",
            data={"reels": reels_data, "count": len(reels_data)}
        )
    
    except Exception as e:
        logging.error(f"Get reels error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Failed to fetch reels",
            errors={"error": str(e)}
        )

@api_router.post("/reels")
async def create_reel(
    video: UploadFile = File(...),
    caption: str = Form(None),
    category: str = Form(None),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Upload new reel"""
    try:
        # Save video and generate thumbnail
        video_path, thumbnail_path = await save_video_with_thumbnail(video)
        
        # Create reel
        reel = Reel(
            user_id=current_user.id,
            video_url=video_path,
            thumbnail_url=thumbnail_path,
            caption=caption,
            category=category.lower() if category else None
        )
        
        db.add(reel)
        await db.commit()
        await db.refresh(reel)
        
        return ApiResponse(
            success=True,
            message="Reel uploaded successfully",
            data={"reel_id": str(reel.id)}
        )
    
    except Exception as e:
        logging.error(f"Create reel error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Failed to upload reel",
            errors={"error": str(e)}
        )

@api_router.post("/reels/{reel_id}/like")
async def like_reel(
    reel_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Like a reel"""
    try:
        # Check if already liked
        result = await db.execute(
            select(ReelLike).where(
                and_(ReelLike.reel_id == reel_id, ReelLike.user_id == current_user.id)
            )
        )
        existing = result.scalar_one_or_none()
        
        if existing:
            return ApiResponse(
                success=False,
                message="Already liked",
                errors={"like": "Already liked"}
            )
        
        # Create like
        like = ReelLike(reel_id=reel_id, user_id=current_user.id)
        db.add(like)
        
        # Increment likes count
        await db.execute(
            update(Reel).where(Reel.id == reel_id).values(likes=Reel.likes + 1)
        )
        
        await db.commit()
        
        return ApiResponse(
            success=True,
            message="Reel liked",
            data={"liked": True}
        )
    
    except Exception as e:
        logging.error(f"Like reel error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Failed to like reel",
            errors={"error": str(e)}
        )

@api_router.delete("/reels/{reel_id}/like")
async def unlike_reel(
    reel_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Unlike a reel"""
    try:
        # Delete like
        result = await db.execute(
            delete(ReelLike).where(
                and_(ReelLike.reel_id == reel_id, ReelLike.user_id == current_user.id)
            )
        )
        
        if result.rowcount == 0:
            return ApiResponse(
                success=False,
                message="Not liked",
                errors={"like": "Not liked"}
            )
        
        # Decrement likes count
        await db.execute(
            update(Reel).where(Reel.id == reel_id).values(likes=Reel.likes - 1)
        )
        
        await db.commit()
        
        return ApiResponse(
            success=True,
            message="Reel unliked",
            data={"liked": False}
        )
    
    except Exception as e:
        logging.error(f"Unlike reel error: {str(e)}")
        return ApiResponse(
            success=False,
            message="Failed to unlike reel",
            errors={"error": str(e)}
        )

# ==================== Favorites Routes ====================

@api_router.get("/favorites")
async def get_favorites(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Get user's favorited pets"""
    try:
        query = (
            select(Pet, User)
            .join(Favorite, Favorite.pet_id == Pet.id)
            .join(User, Pet.seller_id == User.id)
            .where(Favorite.user_id == current_user.id)
            .order_by(Favorite.created_at.desc())
        )
        
        result = await db.execute(query)
        rows = result.all()
        
        pets_data = []
        for pet, seller in rows:
            pets_data.append({
                "id": str(pet.id),
                "name": pet.name,
                "category": pet.category,
                "breed": pet.breed,
                "age": pet.age,
                "price": pet.price,
                "location": pet.location,
                "images": pet.images,
                "is_favorited": True,
                "seller": {
                    "name": seller.name,
                    "verified": seller.verified_seller
                }
            })
        
        return ApiResponse(
            success=True,
            message="Favorites retrieved",
            data={"favorites": pets_data, "count": len(pets_data)}
        )
    
    except Exception as e:
        return ApiResponse(
            success=False,
            message="Failed to fetch favorites",
            errors={"error": str(e)}
        )

@api_router.post("/favorites/{pet_id}")
async def add_favorite(
    pet_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Add pet to favorites"""
    try:
        # Check if already favorited
        result = await db.execute(
            select(Favorite).where(
                and_(Favorite.user_id == current_user.id, Favorite.pet_id == pet_id)
            )
        )
        if result.scalar_one_or_none():
            return ApiResponse(
                success=False,
                message="Already in favorites",
                errors={"favorite": "Already added"}
            )
        
        # Add favorite
        favorite = Favorite(user_id=current_user.id, pet_id=pet_id)
        db.add(favorite)
        await db.commit()
        
        return ApiResponse(
            success=True,
            message="Added to favorites",
            data={"favorited": True}
        )
    
    except Exception as e:
        return ApiResponse(
            success=False,
            message="Failed to add favorite",
            errors={"error": str(e)}
        )

@api_router.delete("/favorites/{pet_id}")
async def remove_favorite(
    pet_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Remove pet from favorites"""
    try:
        result = await db.execute(
            delete(Favorite).where(
                and_(Favorite.user_id == current_user.id, Favorite.pet_id == pet_id)
            )
        )
        
        if result.rowcount == 0:
            return ApiResponse(
                success=False,
                message="Not in favorites",
                errors={"favorite": "Not found"}
            )
        
        await db.commit()
        
        return ApiResponse(
            success=True,
            message="Removed from favorites",
            data={"favorited": False}
        )
    
    except Exception as e:
        return ApiResponse(
            success=False,
            message="Failed to remove favorite",
            errors={"error": str(e)}
        )

# ==================== User/Profile Routes ====================

@api_router.get("/user/profile")
async def get_profile(current_user: User = Depends(get_current_user)):
    """Get current user profile"""
    return ApiResponse(
        success=True,
        message="Profile retrieved",
        data={
            "id": str(current_user.id),
            "name": current_user.name,
            "phone": current_user.phone,
            "email": current_user.email,
            "avatar": current_user.avatar,
            "bio": current_user.bio,
            "city": current_user.city,
            "state": current_user.state,
            "pincode": current_user.pincode,
            "premium": current_user.premium,
            "verified_seller": current_user.verified_seller,
            "rating": current_user.rating / 10.0 if current_user.rating else 0,
            "total_sales": current_user.total_sales,
            "active_listings": current_user.active_listings
        }
    )

@api_router.get("/user/listings")
async def get_user_listings(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Get current user's pet listings"""
    try:
        result = await db.execute(
            select(Pet).where(Pet.seller_id == current_user.id).order_by(Pet.created_at.desc())
        )
        pets = result.scalars().all()
        
        pets_data = [{
            "id": str(pet.id),
            "name": pet.name,
            "category": pet.category,
            "breed": pet.breed,
            "price": pet.price,
            "status": pet.status,
            "images": pet.images,
            "views": pet.views,
            "created_at": pet.created_at.isoformat()
        } for pet in pets]
        
        return ApiResponse(
            success=True,
            message="Listings retrieved",
            data={"listings": pets_data, "count": len(pets_data)}
        )
    
    except Exception as e:
        return ApiResponse(
            success=False,
            message="Failed to fetch listings",
            errors={"error": str(e)}
        )

# Include router
app.include_router(api_router)

# Static files for uploads
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

@app.on_event("startup")
async def startup_event():
    """Initialize database on startup"""
    await init_db()
    logging.info("Database initialized")

@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown"""
    logging.info("Shutting down...")
