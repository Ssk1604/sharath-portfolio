from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ProfileBase(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=255)
    headline: str = Field(..., min_length=1, max_length=255)
    hero_title: str = Field(..., min_length=1, max_length=500)
    hero_subtitle: str = Field(..., min_length=1, max_length=255)
    short_intro: str = Field(..., min_length=1)
    about_description: str = Field(..., min_length=1)
    profile_image_url: Optional[str] = Field(None, max_length=500)
    availability_status: bool = True
    availability_message: str = Field(..., max_length=255)
    location: Optional[str] = Field(None, max_length=255)
    email: EmailStr
    resume_url: Optional[str] = Field(None, max_length=500)
    resume_filename: Optional[str] = Field(None, max_length=255)


class ProfileUpdate(ProfileBase):
    pass


class ProfileOut(ProfileBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    updated_at: datetime


class SocialLinkBase(BaseModel):
    platform: str = Field(..., min_length=1, max_length=100)
    label: str = Field(..., min_length=1, max_length=100)
    url: str = Field(..., min_length=1, max_length=500)
    icon_name: Optional[str] = Field(None, max_length=100)
    display_order: int = 0
    is_visible: bool = True


class SocialLinkCreate(SocialLinkBase):
    pass


class SocialLinkUpdate(SocialLinkBase):
    pass


class SocialLinkOut(SocialLinkBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    updated_at: datetime
