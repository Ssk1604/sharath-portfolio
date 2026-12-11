from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.profile import Profile, SocialLink
from app.schemas.profile import (
    ProfileOut,
    ProfileUpdate,
    SocialLinkCreate,
    SocialLinkOut,
    SocialLinkUpdate,
)

router = APIRouter(prefix="/api/admin", tags=["Admin Profile & Social"])


@router.get("/profile", response_model=ProfileOut)
def get_profile(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    profile = db.query(Profile).first()
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")
    return profile


@router.put("/profile", response_model=ProfileOut)
def update_profile(
    payload: ProfileUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    profile = db.query(Profile).first()
    if not profile:
        profile = Profile(**payload.model_dump())
        db.add(profile)
    else:
        for key, value in payload.model_dump().items():
            setattr(profile, key, value)
    db.commit()
    db.refresh(profile)
    return profile


@router.get("/social-links", response_model=List[SocialLinkOut])
def list_social_links(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return (
        db.query(SocialLink)
        .order_by(SocialLink.display_order.asc(), SocialLink.id.asc())
        .all()
    )


@router.post("/social-links", response_model=SocialLinkOut, status_code=status.HTTP_201_CREATED)
def create_social_link(
    payload: SocialLinkCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = SocialLink(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/social-links/{link_id}", response_model=SocialLinkOut)
def update_social_link(
    link_id: int,
    payload: SocialLinkUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(SocialLink).filter(SocialLink.id == link_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Social link not found")
    for key, value in payload.model_dump().items():
        setattr(item, key, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/social-links/{link_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_social_link(
    link_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(SocialLink).filter(SocialLink.id == link_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Social link not found")
    db.delete(item)
    db.commit()
