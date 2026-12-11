from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.certification import Certification
from app.schemas.certification import CertificationCreate, CertificationOut, CertificationUpdate

router = APIRouter(prefix="/api/admin/certifications", tags=["Admin Certifications"])


@router.get("", response_model=List[CertificationOut])
def list_certifications(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return (
        db.query(Certification)
        .order_by(Certification.display_order.asc(), Certification.id.asc())
        .all()
    )


@router.post("", response_model=CertificationOut, status_code=status.HTTP_201_CREATED)
def create_certification(
    payload: CertificationCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = Certification(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{cert_id}", response_model=CertificationOut)
def update_certification(
    cert_id: int,
    payload: CertificationUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(Certification).filter(Certification.id == cert_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Certification not found")
    for key, value in payload.model_dump().items():
        setattr(item, key, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{cert_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_certification(
    cert_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(Certification).filter(Certification.id == cert_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Certification not found")
    db.delete(item)
    db.commit()
