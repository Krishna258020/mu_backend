from sqlalchemy import Column, String, Boolean, ForeignKey, JSON
from sqlalchemy.dialects.postgresql import UUID
import uuid
from app.core.database import Base

class UserSettings(Base):
    __tablename__ = "user_settings"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, unique=True, index=True)
    
    # App preferences
    theme = Column(String, default="light")  # light, dark, system
    language = Column(String, default="en")
    
    # Notifications
    notifications_enabled = Column(Boolean, default=True)
    email_notifications = Column(Boolean, default=True)
    push_notifications = Column(Boolean, default=True)
    
    # Privacy
    profile_visible = Column(Boolean, default=True)
    
    # Additional settings as JSON for flexibility
    extra_settings = Column(JSON, nullable=True)