from datetime import datetime
from typing import List, Literal, Optional
from pydantic import BaseModel, ConfigDict, Field


AllowedEventType = Literal[
    "page_view",
    "resume_view",
    "resume_download",
    "project_click",
    "social_click",
]


class AnalyticsTrackIn(BaseModel):
    session_id: str = Field(..., min_length=4, max_length=64)
    event_type: AllowedEventType
    target: Optional[str] = Field(None, max_length=255)
    referrer: Optional[str] = Field("Direct", max_length=255)
    device_type: Optional[Literal["Desktop", "Tablet", "Mobile"]] = "Desktop"


class ReferrerStat(BaseModel):
    source: str
    count: int


class DeviceStat(BaseModel):
    device: str
    count: int


class AnalyticsEventOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    session_id: str
    event_type: str
    target: Optional[str] = None
    referrer: str
    device_type: str
    city: Optional[str] = None
    country: Optional[str] = None
    created_at: datetime


class AnalyticsSummaryResponse(BaseModel):
    total_views: int
    unique_visitors: int
    resume_views: int
    resume_downloads: int
    project_clicks: int
    social_clicks: int
    top_referrers: List[ReferrerStat]
    device_split: List[DeviceStat]
    recent_activity: List[AnalyticsEventOut]
