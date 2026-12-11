from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import create_access_token, verify_password
from app.dependencies.auth import get_current_admin
from app.models.admin_user import AdminUser
from app.schemas.auth import AdminUserOut, LoginRequest, TokenResponse
from app.utils.rate_limit import login_rate_limiter

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post("/login", response_model=TokenResponse)
def login(
    payload: LoginRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    login_rate_limiter.check(request)

    user = db.query(AdminUser).filter(AdminUser.email == payload.email).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin account is disabled",
        )

    token = create_access_token(subject=user.email)
    return TokenResponse(access_token=token, user=AdminUserOut.model_validate(user))


@router.post("/logout")
def logout(current_admin: AdminUser = Depends(get_current_admin)):
    # Stateless JWT logout acknowledgment; client discards token.
    return {"message": "Logged out successfully"}


@router.get("/me", response_model=AdminUserOut)
def get_me(current_admin: AdminUser = Depends(get_current_admin)):
    return current_admin
