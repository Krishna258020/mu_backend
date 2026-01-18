from pydantic_settings import BaseSettings
from pathlib import Path

class Settings(BaseSettings):
    # Database
    DATABASE_URL: str
    
    # JWT
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 10080
    
    # File Upload
    UPLOADS_DIR: str = "uploads"
    MAX_FILE_SIZE: int = 104857600  # 100MB
    
    # OTP
    OTP_EXPIRY_MINUTES: int = 10
    
    model_config = {
        "env_file": ".env",
        "case_sensitive": True,
        "extra": "ignore"  # Ignore extra env vars
    }

settings = Settings()

# Create upload directories
ROOT_DIR = Path(__file__).parent.parent.parent
UPLOADS_PATH = ROOT_DIR / settings.UPLOADS_DIR
UPLOADS_PATH.mkdir(exist_ok=True)
(UPLOADS_PATH / "images").mkdir(exist_ok=True)
(UPLOADS_PATH / "videos").mkdir(exist_ok=True)
(UPLOADS_PATH / "thumbnails").mkdir(exist_ok=True)