from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.core.security import decode_access_token
from app.models.analytics import AnalyticsEvent
from app.models.certification import Certification
from app.models.contact_message import ContactMessage
from app.models.education import Education
from app.models.experience import Experience
from app.models.profile import Profile, SocialLink
from app.models.project import Project
from app.models.settings import WebsiteSettings
from app.models.skill import Skill, SkillCategory
from app.schemas.analytics import AnalyticsTrackIn
from app.schemas.certification import CertificationOut
from app.schemas.education import EducationOut
from app.schemas.experience import ExperienceOut
from app.schemas.inbox import ContactSubmission
from app.schemas.portfolio import PortfolioResponse
from app.schemas.project import ProjectOut
from app.schemas.settings import WebsiteSettingsOut
from app.schemas.skill import SkillCategoryOut, SkillOut

router = APIRouter(prefix="/api", tags=["Public Portfolio"])


@router.get("/health")
def health_check():
    return {"status": "ok"}


@router.get("/portfolio", response_model=PortfolioResponse)
def get_public_portfolio(db: Session = Depends(get_db)):
    profile = db.query(Profile).first()
    settings = db.query(WebsiteSettings).first()
    social_links = (
        db.query(SocialLink)
        .filter(SocialLink.is_visible.is_(True))
        .order_by(SocialLink.display_order.asc(), SocialLink.id.asc())
        .all()
    )
    experiences = (
        db.query(Experience)
        .filter(Experience.is_published.is_(True))
        .order_by(Experience.display_order.asc(), Experience.id.asc())
        .all()
    )
    raw_categories = (
        db.query(SkillCategory)
        .options(joinedload(SkillCategory.skills))
        .order_by(SkillCategory.display_order.asc(), SkillCategory.id.asc())
        .all()
    )
    skill_categories: List[SkillCategoryOut] = []
    for cat in raw_categories:
        published_skills = sorted(
            [s for s in cat.skills if s.is_published],
            key=lambda s: (s.display_order, s.id),
        )
        skill_categories.append(
            SkillCategoryOut(
                id=cat.id,
                name=cat.name,
                slug=cat.slug,
                icon_name=cat.icon_name,
                display_order=cat.display_order,
                created_at=cat.created_at,
                updated_at=cat.updated_at,
                skills=[SkillOut.model_validate(s) for s in published_skills],
            )
        )

    projects = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.is_published.is_(True))
        .order_by(Project.display_order.asc(), Project.id.asc())
        .all()
    )
    education = (
        db.query(Education)
        .filter(Education.is_published.is_(True))
        .order_by(Education.display_order.asc(), Education.id.asc())
        .all()
    )
    certifications = (
        db.query(Certification)
        .filter(Certification.is_published.is_(True))
        .order_by(Certification.display_order.asc(), Certification.id.asc())
        .all()
    )

    return PortfolioResponse(
        profile=profile,
        settings=settings,
        social_links=social_links,
        experiences=experiences,
        skill_categories=skill_categories,
        projects=[ProjectOut.from_orm_project(p) for p in projects],
        education=education,
        certifications=certifications,
    )


@router.get("/projects", response_model=List[ProjectOut])
def get_public_projects(db: Session = Depends(get_db)):
    projects = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.is_published.is_(True))
        .order_by(Project.display_order.asc(), Project.id.asc())
        .all()
    )
    return [ProjectOut.from_orm_project(p) for p in projects]


@router.get("/projects/{slug}", response_model=ProjectOut)
def get_public_project_by_slug(slug: str, db: Session = Depends(get_db)):
    project = (
        db.query(Project)
        .options(joinedload(Project.technologies))
        .filter(Project.slug == slug, Project.is_published.is_(True))
        .first()
    )
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )
    return ProjectOut.from_orm_project(project)


@router.get("/skills", response_model=List[SkillCategoryOut])
def get_public_skills(db: Session = Depends(get_db)):
    categories = (
        db.query(SkillCategory)
        .options(joinedload(SkillCategory.skills))
        .order_by(SkillCategory.display_order.asc(), SkillCategory.id.asc())
        .all()
    )
    result: List[SkillCategoryOut] = []
    for cat in categories:
        published_skills = sorted(
            [s for s in cat.skills if s.is_published],
            key=lambda s: (s.display_order, s.id),
        )
        result.append(
            SkillCategoryOut(
                id=cat.id,
                name=cat.name,
                slug=cat.slug,
                icon_name=cat.icon_name,
                display_order=cat.display_order,
                created_at=cat.created_at,
                updated_at=cat.updated_at,
                skills=[SkillOut.model_validate(s) for s in published_skills],
            )
        )
    return result


@router.get("/experience", response_model=List[ExperienceOut])
def get_public_experience(db: Session = Depends(get_db)):
    return (
        db.query(Experience)
        .filter(Experience.is_published.is_(True))
        .order_by(Experience.display_order.asc(), Experience.id.asc())
        .all()
    )


@router.get("/education", response_model=List[EducationOut])
def get_public_education(db: Session = Depends(get_db)):
    return (
        db.query(Education)
        .filter(Education.is_published.is_(True))
        .order_by(Education.display_order.asc(), Education.id.asc())
        .all()
    )


@router.get("/certifications", response_model=List[CertificationOut])
def get_public_certifications(db: Session = Depends(get_db)):
    return (
        db.query(Certification)
        .filter(Certification.is_published.is_(True))
        .order_by(Certification.display_order.asc(), Certification.id.asc())
        .all()
    )


@router.get("/settings", response_model=WebsiteSettingsOut)
def get_public_settings(db: Session = Depends(get_db)):
    settings = db.query(WebsiteSettings).first()
    if not settings:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Settings not found")
    return settings


@router.post("/contact", status_code=status.HTTP_201_CREATED)
def submit_contact_message(payload: ContactSubmission, db: Session = Depends(get_db)):
    clean_name = payload.name.strip()
    if not clean_name:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Name cannot be empty.",
        )

    entry = ContactMessage(
        name=clean_name,
        email=str(payload.email).strip(),
        linkedin_url=payload.linkedin_url.strip() if payload.linkedin_url else None,
        message=payload.message.strip() if payload.message else None,
        source=payload.source,
        status="unread",
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)

    return {
        "status": "ok",
        "id": entry.id,
        "message": f"Thank you, {clean_name}. Your message has been received.",
    }


@router.post("/analytics/track", status_code=status.HTTP_202_ACCEPTED)
def track_analytics_event(
    payload: AnalyticsTrackIn,
    request: Request,
    db: Session = Depends(get_db),
):
    # Exclude authenticated admin sessions from public visitor analytics
    auth_header = request.headers.get("authorization", "")
    if auth_header.lower().startswith("bearer "):
        token = auth_header.split(" ", 1)[1].strip()
        if decode_access_token(token):
            return {"status": "ignored"}

    city = (
        request.headers.get("x-vercel-ip-city")
        or request.headers.get("cf-ipcity")
        or None
    )
    country = (
        request.headers.get("x-vercel-ip-country")
        or request.headers.get("cf-ipcountry")
        or None
    )

    event = AnalyticsEvent(
        session_id=payload.session_id.strip()[:64],
        event_type=payload.event_type,
        target=payload.target.strip()[:255] if payload.target else None,
        referrer=(payload.referrer or "Direct").strip()[:255] or "Direct",
        device_type=payload.device_type or "Desktop",
        city=city[:120] if city else None,
        country=country[:120] if country else None,
    )
    db.add(event)
    db.commit()
    return {"status": "ok"}
