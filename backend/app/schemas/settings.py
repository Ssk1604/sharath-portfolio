from datetime import datetime
from typing import Dict, Optional
from pydantic import BaseModel, ConfigDict, Field


class WebsiteSettingsBase(BaseModel):
    site_title: str = Field(..., min_length=1, max_length=255)
    brand_name: str = Field(..., min_length=1, max_length=100)
    nav_labels: Dict[str, str] = Field(default_factory=dict)
    contact_heading: str = Field(..., min_length=1, max_length=255)
    contact_subheading: str = ""
    footer_text: str = Field("", max_length=500)
    copyright_name: str = Field(..., min_length=1, max_length=255)
    seo_title: str = Field(..., min_length=1, max_length=255)
    seo_description: str = Field(..., min_length=1)
    og_image_url: Optional[str] = Field(None, max_length=500)
    theme_accent: str = Field("#8AB4F8", max_length=30)


class WebsiteSettingsUpdate(WebsiteSettingsBase):
    pass


class WebsiteSettingsOut(WebsiteSettingsBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    updated_at: datetime
