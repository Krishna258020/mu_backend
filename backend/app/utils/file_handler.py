import os
import uuid
from pathlib import Path
from typing import List
from fastapi import UploadFile, HTTPException
from PIL import Image
import subprocess
from app.core.config import settings

ROOT_DIR = Path(__file__).parent.parent.parent
UPLOADS_PATH = ROOT_DIR / settings.UPLOADS_DIR

ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/jpg", "image/png", "image/webp"}
ALLOWED_VIDEO_TYPES = {"video/mp4", "video/mpeg", "video/quicktime", "video/webm"}

async def save_upload_file(upload_file: UploadFile, subfolder: str) -> str:
    """Save uploaded file and return relative path"""
    file_ext = os.path.splitext(upload_file.filename)[1]
    file_name = f"{uuid.uuid4()}{file_ext}"
    file_path = UPLOADS_PATH / subfolder / file_name
    
    # Save file
    content = await upload_file.read()
    with open(file_path, "wb") as f:
        f.write(content)
    
    return f"{settings.UPLOADS_DIR}/{subfolder}/{file_name}"

async def save_images(files: List[UploadFile]) -> List[str]:
    """Save multiple images and return paths"""
    if not files:
        raise HTTPException(status_code=400, detail="No images provided")
    
    if len(files) > 5:
        raise HTTPException(status_code=400, detail="Maximum 5 images allowed")
    
    image_paths = []
    for file in files:
        if file.content_type not in ALLOWED_IMAGE_TYPES:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid image type: {file.content_type}. Allowed: JPG, PNG, WebP"
            )
        
        # Check file size
        content = await file.read()
        if len(content) > 10 * 1024 * 1024:  # 10MB limit for images
            raise HTTPException(status_code=400, detail="Image too large (max 10MB)")
        
        await file.seek(0)  # Reset file pointer
        path = await save_upload_file(file, "images")
        image_paths.append(path)
    
    return image_paths

async def save_video_with_thumbnail(file: UploadFile) -> tuple[str, str]:
    """Save video and generate thumbnail. Returns (video_path, thumbnail_path)"""
    if file.content_type not in ALLOWED_VIDEO_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid video type: {file.content_type}. Allowed: MP4, MPEG, MOV, WebM"
        )
    
    # Check file size (max 100MB)
    content = await file.read()
    if len(content) > 100 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Video too large (max 100MB)")
    
    await file.seek(0)  # Reset file pointer
    
    # Save video
    video_path = await save_upload_file(file, "videos")
    
    # Generate thumbnail using ffmpeg
    video_full_path = ROOT_DIR / video_path
    thumbnail_name = f"{uuid.uuid4()}.jpg"
    thumbnail_path = UPLOADS_PATH / "thumbnails" / thumbnail_name
    
    try:
        # Extract frame at 1 second
        subprocess.run([
            "ffmpeg",
            "-i", str(video_full_path),
            "-ss", "00:00:01",
            "-vframes", "1",
            "-vf", "scale=720:-1",  # Scale to 720px width
            str(thumbnail_path)
        ], check=True, capture_output=True)
        
        thumbnail_rel_path = f"{settings.UPLOADS_DIR}/thumbnails/{thumbnail_name}"
    except subprocess.CalledProcessError as e:
        # If thumbnail generation fails, use a default or skip
        print(f"Thumbnail generation failed: {e}")
        thumbnail_rel_path = ""  # Frontend can handle missing thumbnail
    
    return video_path, thumbnail_rel_path

def format_file_url(file_path: str, request_base: str) -> str:
    """Convert file path to full URL"""
    if not file_path:
        return ""
    return f"{request_base}/{file_path}"