from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.schemas.user import UpdateProfile, ChangePassword
from app.utils.security import get_current_user, verify_password, hash_password

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.put("/profile")
def update_profile(
    request: UpdateProfile,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    user = db.query(User).filter(
        User.id == current_user.id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    user.name = request.name
    user.email = request.email

    db.commit()
    db.refresh(user)

    return {
        "message": "Profile updated successfully",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }
@router.put("/change-password")
def change_password(
    request: ChangePassword,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    user = db.query(User).filter(
        User.id == current_user.id
    ).first()

    if not user:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if not verify_password(
        request.current_password,
        user.password
    ):

        raise HTTPException(
            status_code=400,
            detail="Current password is incorrect."
        )

    if request.new_password != request.confirm_password:

        raise HTTPException(
            status_code=400,
            detail="Passwords do not match."
        )

    user.password = hash_password(
        request.new_password
    )

    db.commit()

    return {

        "message": "Password changed successfully."

    }