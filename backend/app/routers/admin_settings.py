from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.settings import WebsiteSettings
from app.schemas.settings import WebsiteSettingsOut, WebsiteSettingsUpdate

router = APIRouter(prefix="/api/admin/settings", tags=["Admin Settings"])


@router.get("", response_model=WebsiteSettingsOut)
def get_settings_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    ws = db.query(WebsiteSettings).first()
    if not ws:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Website settings not found")
    return ws


@router.put("", response_model=WebsiteSettingsOut)
def update_settings_admin(
    payload: WebsiteSettingsUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    ws = db.query(WebsiteSettings).first()
    if not ws:
        ws = WebsiteSettings(**payload.model_dump())
        db.add(ws)
    else:
        for key, value in payload.model_dump().items():
            setattr(ws, key, value)
    db.commit()
    db.refresh(ws)
    return ws
