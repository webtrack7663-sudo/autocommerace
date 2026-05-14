from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class VehicleBase(BaseModel):
    year: int
    make: str
    model: str
    trim: Optional[str] = None
    vin: str
    stock_number: str
    price: float
    mileage: Optional[int] = None
    condition: str = "used"
    body_type: Optional[str] = None
    color: Optional[str] = None
    interior_color: Optional[str] = None
    transmission: Optional[str] = None
    engine: Optional[str] = None
    fuel_type: Optional[str] = None
    drivetrain: Optional[str] = None
    mpg_city: Optional[float] = None
    mpg_highway: Optional[float] = None
    description: Optional[str] = None
    features: Optional[str] = None
    image_urls: Optional[str] = None
    is_featured: bool = False
    is_available: bool = True

class VehicleCreate(VehicleBase):
    pass

class VehicleUpdate(BaseModel):
    price: Optional[float] = None
    mileage: Optional[int] = None
    condition: Optional[str] = None
    description: Optional[str] = None
    is_featured: Optional[bool] = None
    is_available: Optional[bool] = None

class Vehicle(VehicleBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class UserBase(BaseModel):
    email: EmailStr
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None  # Allow password updates

class User(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class InquiryBase(BaseModel):
    vehicle_id: Optional[int] = None  # Optional for general inquiries
    message: str  # Required field
    phone: Optional[str] = None
    email: Optional[str] = None

class InquiryCreate(InquiryBase):
    pass

class Inquiry(InquiryBase):
    id: int
    user_id: int
    vehicle_id: Optional[int] = None
    status: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class FavoriteBase(BaseModel):
    vehicle_id: int

class Favorite(FavoriteBase):
    id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True
