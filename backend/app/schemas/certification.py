from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class CertificationBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    issuing_organization: str = Field(..., min_length=1, max_length=255)
    issue_date: Optional[str] = Field(None, max_length=50)
    credential_url: Optional[str] = Field(None, max_length=500)
    is_placeholder: bool = False
    display_order: int = 0
    is_published: bool = True


class CertificationCreate(CertificationBase):
    pass


class CertificationUpdate(CertificationBase):
    pass


class CertificationOut(CertificationBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    updated_at: datetime
