from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.project import Project, ProjectTechnology
from app.schemas.project import ProjectCreate, ProjectOut, ProjectUpdate
from app.utils.slug import slugify

router = APIRouter(prefix="/api/admin/projects", tags=["Admin Projects"])


def _ensure_unique_slug(db: Session, base_slug: str, exclude_id: int | None = None) -> str:
    candidate = base_slug
    counter = 1
    while True:
        q = db.query(Project).filter(Project.slug == candidate)
        if exclude_id is not None:
            q = q.filter(Project.id != exclude_id)
        if not q.first():
            return candidate
        counter += 1
        candidate = f"{base_slug}-{counter}"


@router.get("", response_model=List[ProjectOut])
def list_admin_projects(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    projects = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .order_by(Project.display_order.asc(), Project.id.asc())
        .all()
    )
    return [ProjectOut.from_orm_project(p) for p in projects]


@router.post("", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    data = payload.model_dump()
    techs = data.pop("technologies", [])
    raw_slug = data.get("slug") or data["title"]
    data["slug"] = _ensure_unique_slug(db, slugify(raw_slug))

    project = Project(**data)
    db.add(project)
    db.flush()

    for idx, t_name in enumerate(techs, start=1):
        clean_name = t_name.strip()
        if clean_name:
            db.add(ProjectTechnology(project_id=project.id, name=clean_name, display_order=idx))

    db.commit()
    db.refresh(project)
    project = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.id == project.id)
        .first()
    )
    return ProjectOut.from_orm_project(project)


@router.put("/{project_id}", response_model=ProjectOut)
def update_project(
    project_id: int,
    payload: ProjectUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    project = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.id == project_id)
        .first()
    )
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")

    data = payload.model_dump()
    techs = data.pop("technologies", [])
    raw_slug = data.get("slug") or data["title"]
    data["slug"] = _ensure_unique_slug(db, slugify(raw_slug), exclude_id=project.id)

    for key, value in data.items():
        setattr(project, key, value)

    # Replace technologies
    db.query(ProjectTechnology).filter(ProjectTechnology.project_id == project.id).delete()
    for idx, t_name in enumerate(techs, start=1):
        clean_name = t_name.strip()
        if clean_name:
            db.add(ProjectTechnology(project_id=project.id, name=clean_name, display_order=idx))

    db.commit()
    db.refresh(project)
    project = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.id == project.id)
        .first()
    )
    return ProjectOut.from_orm_project(project)


@router.patch("/{project_id}/toggle-publish", response_model=ProjectOut)
def toggle_publish_project(
    project_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    project = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.id == project_id)
        .first()
    )
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    project.is_published = not project.is_published
    db.commit()
    db.refresh(project)
    return ProjectOut.from_orm_project(project)


@router.patch("/{project_id}/toggle-featured", response_model=ProjectOut)
def toggle_featured_project(
    project_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    project = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.id == project_id)
        .first()
    )
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    project.is_featured = not project.is_featured
    db.commit()
    db.refresh(project)
    return ProjectOut.from_orm_project(project)


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    db.delete(project)
    db.commit()
