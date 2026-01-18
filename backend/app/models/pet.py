from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, Text, ARRAY, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from datetime import datetime
import uuid
from app.core.database import Base

class Pet(Base):
    __tablename__ = "pets"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    seller_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, index=True)
    
    # Basic info
    name = Column(String, nullable=False)
    category = Column(String, nullable=False, index=True)  # dogs, cats, birds, fish, rabbits, exotic
    breed = Column(String, nullable=False)
    age = Column(String, nullable=False)  # "3 months", "2 years"
    gender = Column(String, nullable=False)  # Male/Female
    
    # Pricing and location
    price = Column(Integer, nullable=False)  # Store in smallest currency unit
    location = Column(String, nullable=False)
    city = Column(String, nullable=True, index=True)
    state = Column(String, nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    
    # Media
    images = Column(ARRAY(String), nullable=False)  # Array of image URLs
    
    # Details
    description = Column(Text, nullable=False)
    vaccinated = Column(Boolean, default=False)
    certified = Column(Boolean, default=False)
    
    # Status
    featured = Column(Boolean, default=False)
    status = Column(String, default="active")  # active, sold, inactive
    
    # Metadata
    views = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)