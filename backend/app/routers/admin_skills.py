from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.skill import Skill, SkillCategory
from app.schemas.skill import (
    SkillCategoryCreate,
    SkillCategoryOut,
    SkillCategoryUpdate,
    SkillCreate,
    SkillOut,
    SkillUpdate,
)
from app.utils.slug import slugify

router = APIRouter(prefix="/api/admin", tags=["Admin Skills"])


@router.get("/skill-categories", response_model=List[SkillCategoryOut])
def list_skill_categories(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return (
        db.query(SkillCategory)
        .options(joinedload(SkillCategory.skills))
        .order_by(SkillCategory.display_order.asc(), SkillCategory.id.asc())
        .all()
    )


@router.post("/skill-categories", response_model=SkillCategoryOut, status_code=status.HTTP_201_CREATED)
def create_skill_category(
    payload: SkillCategoryCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    data = payload.model_dump()
    data["slug"] = slugify(data.get("slug") or data["name"])
    existing = db.query(SkillCategory).filter(
        (SkillCategory.name == data["name"]) | (SkillCategory.slug == data["slug"])
    ).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Category already exists")
    cat = SkillCategory(**data)
    db.add(cat)
    db.commit()
    db.refresh(cat)
    return cat


@router.put("/skill-categories/{category_id}", response_model=SkillCategoryOut)
def update_skill_category(
    category_id: int,
    payload: SkillCategoryUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    cat = db.query(SkillCategory).filter(SkillCategory.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Skill category not found")
    data = payload.model_dump()
    data["slug"] = slugify(data.get("slug") or data["name"])
    for key, value in data.items():
        setattr(cat, key, value)
    db.commit()
    db.refresh(cat)
    return cat


@router.delete("/skill-categories/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_skill_category(
    category_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    cat = db.query(SkillCategory).filter(SkillCategory.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Skill category not found")
    db.delete(cat)
    db.commit()


@router.get("/skills", response_model=List[SkillOut])
def list_skills(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return (
        db.query(Skill)
        .order_by(Skill.category_id.asc(), Skill.display_order.asc(), Skill.id.asc())
        .all()
    )


@router.post("/skills", response_model=SkillOut, status_code=status.HTTP_201_CREATED)
def create_skill(
    payload: SkillCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    cat = db.query(SkillCategory).filter(SkillCategory.id == payload.category_id).first()
    if not cat:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Skill category not found")
    skill = Skill(**payload.model_dump())
    db.add(skill)
    db.commit()
    db.refresh(skill)
    return skill


@router.put("/skills/{skill_id}", response_model=SkillOut)
def update_skill(
    skill_id: int,
    payload: SkillUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    skill = db.query(Skill).filter(Skill.id == skill_id).first()
    if not skill:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Skill not found")
    cat = db.query(SkillCategory).filter(SkillCategory.id == payload.category_id).first()
    if not cat:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Skill category not found")
    for key, value in payload.model_dump().items():
        setattr(skill, key, value)
    db.commit()
    db.refresh(skill)
    return skill


@router.delete("/skills/{skill_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_skill(
    skill_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    skill = db.query(Skill).filter(Skill.id == skill_id).first()
    if not skill:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Skill not found")
    db.delete(skill)
    db.commit()
