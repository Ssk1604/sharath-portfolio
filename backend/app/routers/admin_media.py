import uuid
from pathlib import Path
from typing import List, Optional

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.media import MediaAsset
from app.models.profile import Profile
from app.schemas.media import MediaAssetOut

router = APIRouter(prefix="/api/admin/media", tags=["Admin Media"])

ALLOWED_IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}
ALLOWED_IMAGE_MIMES = {
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
    "image/gif",
    "image/svg+xml",
}


def _save_upload(file: UploadFile, subdir: str, max_mb: int) -> tuple[str, bytes]:
    settings = get_settings()
    content = file.file.read()
    max_bytes = max_mb * 1024 * 1024
    if len(content) == 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Uploaded file is empty")
    if len(content) > max_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File exceeds maximum size limit of {max_mb}MB",
        )

    ext = Path(file.filename or "").suffix.lower()
    stored_filename = f"{uuid.uuid4().hex}{ext}"
    target_dir = settings.upload_path / subdir
    target_dir.mkdir(parents=True, exist_ok=True)
    target_file = target_dir / stored_filename
    target_file.write_bytes(content)
    return stored_filename, content


@router.get("", response_model=List[MediaAssetOut])
def list_media(
    file_type: Optional[str] = None,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    q = db.query(MediaAsset)
    if file_type:
        q = q.filter(MediaAsset.file_type == file_type)
    return q.order_by(MediaAsset.created_at.desc()).all()


@router.post("/upload-image", response_model=MediaAssetOut, status_code=status.HTTP_201_CREATED)
def upload_image(
    file: UploadFile = File(...),
    alt_text: Optional[str] = Form(None),
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    settings = get_settings()
    ext = Path(file.filename or "").suffix.lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS or (file.content_type not in ALLOWED_IMAGE_MIMES):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported image format. Allowed: PNG, JPG, JPEG, WEBP, GIF, SVG.",
        )

    stored_filename, content = _save_upload(file, "images", settings.MAX_IMAGE_SIZE_MB)
    file_url = f"/uploads/images/{stored_filename}"

    asset = MediaAsset(
        filename=file.filename or stored_filename,
        stored_filename=f"images/{stored_filename}",
        file_url=file_url,
        file_type="image",
        mime_type=file.content_type or "application/octet-stream",
        file_size=len(content),
        alt_text=alt_text,
    )
    db.add(asset)
    db.commit()
    db.refresh(asset)
    return asset


@router.post("/upload-resume", response_model=MediaAssetOut, status_code=status.HTTP_201_CREATED)
def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    settings = get_settings()
    ext = Path(file.filename or "").suffix.lower()
    if ext != ".pdf" or file.content_type not in {"application/pdf", "application/x-pdf"}:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Resume must be a valid PDF file.",
        )

    stored_filename, content = _save_upload(file, "resumes", settings.MAX_RESUME_SIZE_MB)
    file_url = f"/uploads/resumes/{stored_filename}"

    asset = MediaAsset(
        filename=file.filename or "resume.pdf",
        stored_filename=f"resumes/{stored_filename}",
        file_url=file_url,
        file_type="resume",
        mime_type="application/pdf",
        file_size=len(content),
        alt_text="Resume PDF",
    )
    db.add(asset)

    # Update profile's active resume URL
    profile = db.query(Profile).first()
    if profile:
        profile.resume_url = file_url
        profile.resume_filename = file.filename or "resume.pdf"

    db.commit()
    db.refresh(asset)
    return asset


@router.delete("/{asset_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_media(
    asset_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    settings = get_settings()
    asset = db.query(MediaAsset).filter(MediaAsset.id == asset_id).first()
    if not asset:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Media asset not found")

    file_path = settings.upload_path / asset.stored_filename
    if file_path.exists() and file_path.is_file():
        file_path.unlink()

    # Clear profile reference if this was the active resume or profile image
    profile = db.query(Profile).first()
    if profile:
        if profile.resume_url == asset.file_url:
            profile.resume_url = None
            profile.resume_filename = None
        if profile.profile_image_url == asset.file_url:
            profile.profile_image_url = None

    db.delete(asset)
    db.commit()
