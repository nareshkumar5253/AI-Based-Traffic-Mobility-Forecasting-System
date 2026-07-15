from datetime import datetime, timedelta

from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from jose import JWTError, jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.config import (
    SECRET_KEY,
    ALGORITHM,
    ACCESS_TOKEN_EXPIRE_MINUTES,
)

from app.database import get_db
from app.models.user import User



# =====================================================
# JWT Authentication
# =====================================================

security = HTTPBearer(
    auto_error=False
)



# =====================================================
# Password Encryption
# =====================================================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)



def hash_password(password: str):

    return pwd_context.hash(password)



def verify_password(password, hashed_password):

    return pwd_context.verify(
        password,
        hashed_password
    )



# =====================================================
# Create JWT Token
# =====================================================

def create_access_token(data: dict):

    to_encode = data.copy()


    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )


    to_encode.update(
        {
            "exp": expire
        }
    )


    token = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


    return token




# =====================================================
# Decode JWT Token
# =====================================================

def decode_access_token(token: str):

    try:

        print("==============================")
        print("DECODING TOKEN")
        print("SECRET:", SECRET_KEY)
        print("ALGORITHM:", ALGORITHM)


        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )


        print("SUCCESS PAYLOAD:")
        print(payload)
        print("==============================")


        return payload


    except JWTError as e:

        print("==============================")
        print("JWT FAILED")
        print("ERROR:", e)
        print("==============================")


        return None


# =====================================================
# Get Current Logged User
# =====================================================

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db),
):


    # Check Authorization Header

    if not credentials:

        raise HTTPException(
            status_code=401,
            detail="Missing authorization token"
        )



    token = credentials.credentials



    # Decode JWT

    payload = decode_access_token(token)



    if not payload:

        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )



    email = payload.get("sub")



    if not email:

        raise HTTPException(
            status_code=401,
            detail="Invalid token payload"
        )



    # Get User From Database

    user = db.query(User).filter(
        User.email == email
    ).first()



    if not user:

        raise HTTPException(
            status_code=401,
            detail="User not found"
        )



    return user