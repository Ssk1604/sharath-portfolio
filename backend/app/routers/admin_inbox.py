from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.models.contact_message import ContactMessage
from app.schemas.inbox import (
    ContactMessageOut,
    ContactMessageStatusUpdate,
    InboxListResponse,
)

router = APIRouter(prefix="/api/admin/inbox", tags=["Admin Inbox"])


@router.get("", response_model=InboxListResponse)
def list_inbox_messages(
    status_filter: Optional[str] = Query(None, alias="status"),
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    query = db.query(ContactMessage)
    if status_filter and status_filter in {"unread", "read", "archived"}:
        query = query.filter(ContactMessage.status == status_filter)

    items = query.order_by(ContactMessage.created_at.desc(), ContactMessage.id.desc()).all()
    unread_count = db.query(ContactMessage).filter(ContactMessage.status == "unread").count()
    total_count = db.query(ContactMessage).count()

    return InboxListResponse(
        unread_count=unread_count,
        total_count=total_count,
        items=[ContactMessageOut.model_validate(item) for item in items],
    )


@router.patch("/{message_id}", response_model=ContactMessageOut)
def update_inbox_message_status(
    message_id: int,
    payload: ContactMessageStatusUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")

    msg.status = payload.status
    db.commit()
    db.refresh(msg)
    return ContactMessageOut.model_validate(msg)


@router.delete("/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_inbox_message(
    message_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")

    db.delete(msg)
    db.commit()
    return None
