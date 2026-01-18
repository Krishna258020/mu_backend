from sqlalchemy import Column, String, Boolean, DateTime, Integer
from sqlalchemy.dialects.postgresql import UUID
from datetime import datetime
import uuid
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    phone = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=True)
    password_hash = Column(String, nullable=False)
    avatar = Column(String, nullable=True)
    
    # OTP fields
    otp = Column(String, nullable=True)
    otp_expiry = Column(DateTime, nullable=True)
    verified = Column(Boolean, default=False)
    
    # Profile fields
    bio = Column(String, nullable=True)
    city = Column(String, nullable=True)
    state = Column(String, nullable=True)
    pincode = Column(String, nullable=True)
    
    # Stats
    rating = Column(Integer, default=0)  # Store as integer (48 = 4.8 stars)
    total_sales = Column(Integer, default=0)
    active_listings = Column(Integer, default=0)
    
    # Premium status
    premium = Column(Boolean, default=False)
    verified_seller = Column(Boolean, default=False)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)