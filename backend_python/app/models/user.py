from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    USER = "user"
    RESTAURANT_OWNER = "restaurant_owner"
    ADMIN = "admin"
    DELIVERY_PERSON = "delivery_person"

class Address(BaseModel):
    street: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zipCode: Optional[str] = None
    country: Optional[str] = None
    isDefault: bool = False

class UserBase(BaseModel):
    name: str
    email: EmailStr
    phone: str
    role: UserRole = UserRole.USER
    isActive: bool = True
    isVerified: bool = False

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    role: Optional[UserRole] = None
    isActive: Optional[bool] = None

class UserInDB(UserBase):
    id: str = Field(alias="_id")
    password: str
    addresses: List[Address] = []
    favorites: List[str] = []
    createdAt: datetime
    updatedAt: datetime

class UserResponse(UserBase):
    id: str
    addresses: List[Address] = []
    favorites: List[str] = []

    class Config:
        from_attributes = True
        populate_by_name = True
