from datetime import datetime
from typing import List, Literal, Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ContactSubmission(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    linkedin_url: Optional[str] = Field(None, max_length=500)
    message: Optional[str] = Field(None, max_length=2000)
    source: Literal["contact", "connect_popup"] = "contact"


class ContactMessageOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    linkedin_url: Optional[str] = None
    message: Optional[str] = None
    source: str
    status: str
    created_at: datetime
    updated_at: datetime


class ContactMessageStatusUpdate(BaseModel):
    status: Literal["unread", "read", "archived"]


class InboxListResponse(BaseModel):
    unread_count: int
    total_count: int
    items: List[ContactMessageOut]
