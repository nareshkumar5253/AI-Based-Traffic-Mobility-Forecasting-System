from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

    class Config:
        from_attributes = True



class UpdateProfile(BaseModel):

    name: str

    email: EmailStr

class ChangePassword(BaseModel):

    current_password: str

    new_password: str = Field(
        min_length=8,
        max_length=100
    )

    confirm_password: str