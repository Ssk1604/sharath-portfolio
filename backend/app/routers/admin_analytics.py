from fastapi import APIRouter, Depends, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.analytics import AnalyticsEvent
from app.schemas.analytics import (
    AnalyticsEventOut,
    AnalyticsSummaryResponse,
    DeviceStat,
    ReferrerStat,
)

router = APIRouter(prefix="/api/admin/analytics", tags=["Admin Analytics"])


@router.get("", response_model=AnalyticsSummaryResponse)
def get_analytics_summary(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    total_views = (
        db.query(AnalyticsEvent)
        .filter(AnalyticsEvent.event_type == "page_view")
        .count()
    )
    unique_visitors = (
        db.query(func.count(func.distinct(AnalyticsEvent.session_id)))
        .scalar()
        or 0
    )
    resume_views = (
        db.query(AnalyticsEvent)
        .filter(AnalyticsEvent.event_type == "resume_view")
        .count()
    )
    resume_downloads = (
        db.query(AnalyticsEvent)
        .filter(AnalyticsEvent.event_type == "resume_download")
        .count()
    )
    project_clicks = (
        db.query(AnalyticsEvent)
        .filter(AnalyticsEvent.event_type == "project_click")
        .count()
    )
    social_clicks = (
        db.query(AnalyticsEvent)
        .filter(AnalyticsEvent.event_type == "social_click")
        .count()
    )

    referrer_rows = (
        db.query(AnalyticsEvent.referrer, func.count(AnalyticsEvent.id).label("cnt"))
        .filter(AnalyticsEvent.event_type == "page_view")
        .group_by(AnalyticsEvent.referrer)
        .order_by(func.count(AnalyticsEvent.id).desc())
        .limit(6)
        .all()
    )
    top_referrers = [ReferrerStat(source=row[0], count=row[1]) for row in referrer_rows]

    device_rows = (
        db.query(AnalyticsEvent.device_type, func.count(AnalyticsEvent.id).label("cnt"))
        .filter(AnalyticsEvent.event_type == "page_view")
        .group_by(AnalyticsEvent.device_type)
        .order_by(func.count(AnalyticsEvent.id).desc())
        .all()
    )
    device_split = [DeviceStat(device=row[0], count=row[1]) for row in device_rows]

    recent_events = (
        db.query(AnalyticsEvent)
        .order_by(AnalyticsEvent.created_at.desc(), AnalyticsEvent.id.desc())
        .limit(25)
        .all()
    )

    return AnalyticsSummaryResponse(
        total_views=total_views,
        unique_visitors=unique_visitors,
        resume_views=resume_views,
        resume_downloads=resume_downloads,
        project_clicks=project_clicks,
        social_clicks=social_clicks,
        top_referrers=top_referrers,
        device_split=device_split,
        recent_activity=[AnalyticsEventOut.model_validate(e) for e in recent_events],
    )


@router.delete("", status_code=status.HTTP_204_NO_CONTENT)
def reset_analytics(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    db.query(AnalyticsEvent).delete()
    db.commit()
    return None
