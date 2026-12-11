from datetime import datetime, timezone
from typing import Dict, Optional
from sqlalchemy import DateTime, Integer, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


class WebsiteSettings(Base):
    __tablename__ = "website_settings"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    site_title: Mapped[str] = mapped_column(String(255), nullable=False)
    brand_name: Mapped[str] = mapped_column(String(100), default="SHARATH", nullable=False)
    nav_labels: Mapped[Dict[str, str]] = mapped_column(JSON, default=dict, nullable=False)
    contact_heading: Mapped[str] = mapped_column(String(255), default="Get in Touch", nullable=False)
    contact_subheading: Mapped[str] = mapped_column(Text, default="", nullable=False)
    footer_text: Mapped[str] = mapped_column(String(500), default="", nullable=False)
    copyright_name: Mapped[str] = mapped_column(String(255), default="Sharath Kumar Samala", nullable=False)
    seo_title: Mapped[str] = mapped_column(String(255), nullable=False)
    seo_description: Mapped[str] = mapped_column(Text, nullable=False)
    og_image_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    theme_accent: Mapped[str] = mapped_column(String(30), default="#8AB4F8", nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)
