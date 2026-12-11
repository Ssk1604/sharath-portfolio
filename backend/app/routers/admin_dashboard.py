from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.certification import Certification
from app.models.education import Education
from app.models.experience import Experience
from app.models.media import MediaAsset
from app.models.profile import Profile
from app.models.project import Project
from app.models.settings import WebsiteSettings
from app.models.skill import Skill, SkillCategory
from app.schemas.portfolio import DashboardStatsResponse, RecentUpdateItem

router = APIRouter(prefix="/api/admin/dashboard", tags=["Admin Dashboard"])


@router.get("/stats", response_model=DashboardStatsResponse)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    total_projects = db.query(Project).count()
    published_projects = db.query(Project).filter(Project.is_published.is_(True)).count()
    draft_projects = total_projects - published_projects
    featured_projects = db.query(Project).filter(Project.is_featured.is_(True)).count()
    total_skills = db.query(Skill).count()
    total_skill_categories = db.query(SkillCategory).count()
    experience_entries = db.query(Experience).count()
    education_entries = db.query(Education).count()
    certifications_count = db.query(Certification).count()
    media_assets_count = db.query(MediaAsset).count()

    recent_updates: List[RecentUpdateItem] = []

    for p in db.query(Project).order_by(Project.updated_at.desc()).limit(3).all():
        recent_updates.append(
            RecentUpdateItem(section="Project", title=p.title, updated_at=p.updated_at)
        )
    for exp in db.query(Experience).order_by(Experience.updated_at.desc()).limit(2).all():
        recent_updates.append(
            RecentUpdateItem(
                section="Experience",
                title=f"{exp.company} — {exp.position}",
                updated_at=exp.updated_at,
            )
        )
    profile = db.query(Profile).first()
    if profile:
        recent_updates.append(
            RecentUpdateItem(section="Profile", title=profile.full_name, updated_at=profile.updated_at)
        )
    ws = db.query(WebsiteSettings).first()
    if ws:
        recent_updates.append(
            RecentUpdateItem(section="Settings", title=ws.site_title, updated_at=ws.updated_at)
        )

    recent_updates.sort(key=lambda x: x.updated_at, reverse=True)

    return DashboardStatsResponse(
        total_projects=total_projects,
        published_projects=published_projects,
        draft_projects=draft_projects,
        featured_projects=featured_projects,
        total_skills=total_skills,
        total_skill_categories=total_skill_categories,
        experience_entries=experience_entries,
        education_entries=education_entries,
        certifications_count=certifications_count,
        media_assets_count=media_assets_count,
        recent_updates=recent_updates[:8],
    )
