from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict, Field


class ProjectTechnologyOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    display_order: int


class ProjectBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    slug: Optional[str] = Field(None, max_length=255)
    short_description: str = Field(..., min_length=1)
    problem_statement: str = ""
    technical_approach: str = ""
    contribution: str = ""
    implementation_concepts: List[str] = Field(default_factory=list)
    screenshots: List[str] = Field(default_factory=list)
    thumbnail_url: Optional[str] = Field(None, max_length=500)
    github_url: Optional[str] = Field(None, max_length=500)
    live_demo_url: Optional[str] = Field(None, max_length=500)
    visualization_type: Optional[str] = Field(None, max_length=50)
    is_featured: bool = False
    is_published: bool = True
    display_order: int = 0
    technologies: List[str] = Field(default_factory=list)


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(ProjectBase):
    pass


class ProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    slug: str
    short_description: str
    problem_statement: str
    technical_approach: str
    contribution: str
    implementation_concepts: List[str]
    screenshots: List[str]
    thumbnail_url: Optional[str]
    github_url: Optional[str]
    live_demo_url: Optional[str]
    visualization_type: Optional[str]
    is_featured: bool
    is_published: bool
    display_order: int
    technologies: List[str]
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_orm_project(cls, project) -> "ProjectOut":
        return cls(
            id=project.id,
            title=project.title,
            slug=project.slug,
            short_description=project.short_description,
            problem_statement=project.problem_statement,
            technical_approach=project.technical_approach,
            contribution=project.contribution,
            implementation_concepts=project.implementation_concepts or [],
            screenshots=project.screenshots or [],
            thumbnail_url=project.thumbnail_url,
            github_url=project.github_url,
            live_demo_url=project.live_demo_url,
            visualization_type=project.visualization_type,
            is_featured=project.is_featured,
            is_published=project.is_published,
            display_order=project.display_order,
            technologies=[t.name for t in (project.technologies or [])],
            created_at=project.created_at,
            updated_at=project.updated_at,
        )
