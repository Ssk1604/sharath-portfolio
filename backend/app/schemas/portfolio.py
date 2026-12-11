from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel

from app.schemas.certification import CertificationOut
from app.schemas.education import EducationOut
from app.schemas.experience import ExperienceOut
from app.schemas.profile import ProfileOut, SocialLinkOut
from app.schemas.project import ProjectOut
from app.schemas.settings import WebsiteSettingsOut
from app.schemas.skill import SkillCategoryOut


class PortfolioResponse(BaseModel):
    profile: Optional[ProfileOut]
    settings: Optional[WebsiteSettingsOut]
    social_links: List[SocialLinkOut]
    experiences: List[ExperienceOut]
    skill_categories: List[SkillCategoryOut]
    projects: List[ProjectOut]
    education: List[EducationOut]
    certifications: List[CertificationOut]


class RecentUpdateItem(BaseModel):
    section: str
    title: str
    updated_at: datetime


class DashboardStatsResponse(BaseModel):
    total_projects: int
    published_projects: int
    draft_projects: int
    featured_projects: int
    total_skills: int
    total_skill_categories: int
    experience_entries: int
    education_entries: int
    certifications_count: int
    media_assets_count: int
    recent_updates: List[RecentUpdateItem]
