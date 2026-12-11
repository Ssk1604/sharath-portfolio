from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.education import Education
from app.schemas.education import EducationCreate, EducationOut, EducationUpdate

router = APIRouter(prefix="/api/admin/education", tags=["Admin Education"])


@router.get("", response_model=List[EducationOut])
def list_education(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return (
        db.query(Education)
        .order_by(Education.display_order.asc(), Education.id.asc())
        .all()
    )


@router.post("", response_model=EducationOut, status_code=status.HTTP_201_CREATED)
def create_education(
    payload: EducationCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = Education(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{edu_id}", response_model=EducationOut)
def update_education(
    edu_id: int,
    payload: EducationUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(Education).filter(Education.id == edu_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Education entry not found")
    for key, value in payload.model_dump().items():
        setattr(item, key, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{edu_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_education(
    edu_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(Education).filter(Education.id == edu_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Education entry not found")
    db.delete(item)
    db.commit()
