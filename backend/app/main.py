from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from app.core.config import get_settings
from app.core.database import Base, SessionLocal, engine
from app.models import *  # noqa: F401, F403
from app.routers import (
    admin_analytics,
    admin_certifications,
    admin_dashboard,
    admin_education,
    admin_experience,
    admin_inbox,
    admin_media,
    admin_profile,
    admin_projects,
    admin_settings,
    admin_skills,
    auth,
    public,
)
from app.services.seed import seed_database

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Ensure upload directories exist
    (settings.upload_path / "images").mkdir(parents=True, exist_ok=True)
    (settings.upload_path / "resumes").mkdir(parents=True, exist_ok=True)

    # Create tables if not already created via Alembic (convenient for dev/test)
    Base.metadata.create_all(bind=engine)

    # Seed initial portfolio data and env-configured admin user idempotently
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()

    yield


app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description="Backend API and CMS for Sharath Kumar Samala's developer portfolio.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred."},
    )


# Ensure upload directory exists before mounting StaticFiles
(settings.upload_path / "images").mkdir(parents=True, exist_ok=True)
(settings.upload_path / "resumes").mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(settings.upload_path)), name="uploads")

# Routers
app.include_router(auth.router)
app.include_router(public.router)
app.include_router(admin_dashboard.router)
app.include_router(admin_analytics.router)
app.include_router(admin_inbox.router)
app.include_router(admin_profile.router)
app.include_router(admin_experience.router)
app.include_router(admin_skills.router)
app.include_router(admin_projects.router)
app.include_router(admin_education.router)
app.include_router(admin_certifications.router)
app.include_router(admin_settings.router)
app.include_router(admin_media.router)
