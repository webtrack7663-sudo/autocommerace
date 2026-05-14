from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from schemas.schemas import User, UserUpdate, Inquiry, InquiryCreate, Favorite, Vehicle
from models.database import (
    User as UserModel,
    Favorite as FavoriteModel,
    Inquiry as InquiryModel,
    Vehicle as VehicleModel
)
from utils.auth import get_current_user, get_db, get_password_hash
from datetime import datetime
from pydantic import BaseModel

router = APIRouter()

@router.get("/me", response_model=User)
async def get_current_user_profile(
    current_user: UserModel = Depends(get_current_user)
):
    """
    Get current user profile
    """
    return current_user

@router.put("/me", response_model=User)
async def update_user_profile(
    user_update: UserUpdate,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update current user profile
    """
    # Check if email is being updated and if it's already taken
    if user_update.email and user_update.email != current_user.email:
        existing_user = db.query(UserModel).filter(
            UserModel.email == user_update.email
        ).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already in use"
            )
        current_user.email = user_update.email
    
    # Update other fields
    if user_update.first_name is not None:
        current_user.first_name = user_update.first_name
    if user_update.last_name is not None:
        current_user.last_name = user_update.last_name
    if user_update.phone is not None:
        current_user.phone = user_update.phone
    
    # Update password if provided
    if user_update.password:
        current_user.hashed_password = get_password_hash(user_update.password)
    
    current_user.updated_at = datetime.utcnow()
    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    
    return current_user

@router.get("/favorites", response_model=list[dict])
async def get_user_favorites(
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get user favorite vehicles with full vehicle details
    """
    favorites = db.query(FavoriteModel).filter(
        FavoriteModel.user_id == current_user.id
    ).all()
    
    result = []
    for favorite in favorites:
        vehicle = db.query(VehicleModel).filter(
            VehicleModel.id == favorite.vehicle_id
        ).first()
        if vehicle:
            # Convert vehicle to dict for proper serialization using Pydantic v2
            try:
                vehicle_dict = Vehicle.model_validate(vehicle, from_attributes=True).model_dump()
            except Exception as e:
                # Fallback: manual conversion if Pydantic fails
                vehicle_dict = {
                    "id": vehicle.id,
                    "year": vehicle.year,
                    "make": vehicle.make,
                    "model": vehicle.model,
                    "trim": vehicle.trim,
                    "vin": vehicle.vin,
                    "stock_number": vehicle.stock_number,
                    "price": float(vehicle.price) if vehicle.price else None,
                    "mileage": vehicle.mileage,
                    "condition": vehicle.condition,
                    "body_type": vehicle.body_type,
                    "color": vehicle.color,
                    "interior_color": vehicle.interior_color,
                    "transmission": vehicle.transmission,
                    "engine": vehicle.engine,
                    "fuel_type": vehicle.fuel_type,
                    "drivetrain": vehicle.drivetrain,
                    "mpg_city": float(vehicle.mpg_city) if vehicle.mpg_city else None,
                    "mpg_highway": float(vehicle.mpg_highway) if vehicle.mpg_highway else None,
                    "description": vehicle.description,
                    "features": vehicle.features,
                    "image_urls": vehicle.image_urls,
                    "is_featured": bool(vehicle.is_featured),
                    "is_available": bool(vehicle.is_available),
                    "created_at": vehicle.created_at.isoformat() if vehicle.created_at else None,
                    "updated_at": vehicle.updated_at.isoformat() if vehicle.updated_at else None,
                }
            result.append({
                "id": favorite.id,
                "user_id": favorite.user_id,
                "vehicle_id": favorite.vehicle_id,
                "created_at": favorite.created_at.isoformat() if favorite.created_at else None,
                "vehicle": vehicle_dict
            })
    
    return result

@router.post("/favorites/{vehicle_id}", response_model=dict)
async def add_favorite(
    vehicle_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Add vehicle to favorites
    """
    # Check if vehicle exists
    vehicle = db.query(VehicleModel).filter(VehicleModel.id == vehicle_id).first()
    if not vehicle:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Vehicle not found"
        )
    
    # Check if already favorited
    existing = db.query(FavoriteModel).filter(
        FavoriteModel.user_id == current_user.id,
        FavoriteModel.vehicle_id == vehicle_id
    ).first()
    
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Vehicle already in favorites"
        )
    
    # Create favorite
    favorite = FavoriteModel(
        user_id=current_user.id,
        vehicle_id=vehicle_id
    )
    db.add(favorite)
    db.commit()
    db.refresh(favorite)
    
    return {
        "message": f"Vehicle {vehicle_id} added to favorites",
        "favorite_id": favorite.id
    }

@router.delete("/favorites/{vehicle_id}")
async def remove_favorite(
    vehicle_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Remove vehicle from favorites
    """
    favorite = db.query(FavoriteModel).filter(
        FavoriteModel.user_id == current_user.id,
        FavoriteModel.vehicle_id == vehicle_id
    ).first()
    
    if not favorite:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Favorite not found"
        )
    
    db.delete(favorite)
    db.commit()
    
    return {"message": f"Vehicle {vehicle_id} removed from favorites"}

@router.get("/inquiries", response_model=list[dict])
async def get_user_inquiries(
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get user vehicle inquiries with full vehicle details
    """
    inquiries = db.query(InquiryModel).filter(
        InquiryModel.user_id == current_user.id
    ).order_by(InquiryModel.created_at.desc()).all()
    
    result = []
    for inquiry in inquiries:
        vehicle = None
        vehicle_dict = None
        if inquiry.vehicle_id:
            vehicle = db.query(VehicleModel).filter(
                VehicleModel.id == inquiry.vehicle_id
            ).first()
            if vehicle:
                # Convert vehicle to dict for proper serialization using Pydantic v2
                try:
                    vehicle_dict = Vehicle.model_validate(vehicle, from_attributes=True).model_dump()
                except Exception as e:
                    # Fallback: manual conversion if Pydantic fails
                    vehicle_dict = {
                        "id": vehicle.id,
                        "year": vehicle.year,
                        "make": vehicle.make,
                        "model": vehicle.model,
                        "trim": vehicle.trim,
                        "vin": vehicle.vin,
                        "stock_number": vehicle.stock_number,
                        "price": float(vehicle.price) if vehicle.price else None,
                        "mileage": vehicle.mileage,
                        "condition": vehicle.condition,
                        "body_type": vehicle.body_type,
                        "color": vehicle.color,
                        "interior_color": vehicle.interior_color,
                        "transmission": vehicle.transmission,
                        "engine": vehicle.engine,
                        "fuel_type": vehicle.fuel_type,
                        "drivetrain": vehicle.drivetrain,
                        "mpg_city": float(vehicle.mpg_city) if vehicle.mpg_city else None,
                        "mpg_highway": float(vehicle.mpg_highway) if vehicle.mpg_highway else None,
                        "description": vehicle.description,
                        "features": vehicle.features,
                        "image_urls": vehicle.image_urls,
                        "is_featured": bool(vehicle.is_featured),
                        "is_available": bool(vehicle.is_available),
                        "created_at": vehicle.created_at.isoformat() if vehicle.created_at else None,
                        "updated_at": vehicle.updated_at.isoformat() if vehicle.updated_at else None,
                    }
        
        result.append({
            "id": inquiry.id,
            "user_id": inquiry.user_id,
            "vehicle_id": inquiry.vehicle_id,
            "message": inquiry.message,
            "phone": inquiry.phone,
            "email": inquiry.email,
            "status": inquiry.status,
            "created_at": inquiry.created_at.isoformat() if inquiry.created_at else None,
            "updated_at": inquiry.updated_at.isoformat() if inquiry.updated_at else None,
            "vehicle": vehicle_dict
        })
    
    return result

@router.post("/inquiries", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_inquiry(
    inquiry_data: InquiryCreate,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new inquiry for a vehicle (or general inquiry if vehicle_id is 0)
    """
    # If vehicle_id is provided and valid, check if vehicle exists
    vehicle_id = None
    if inquiry_data.vehicle_id and inquiry_data.vehicle_id > 0:
        vehicle = db.query(VehicleModel).filter(
            VehicleModel.id == inquiry_data.vehicle_id
        ).first()
        if not vehicle:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Vehicle not found"
            )
        vehicle_id = inquiry_data.vehicle_id
    # Otherwise vehicle_id remains None for general inquiries
    
    # Create inquiry
    inquiry = InquiryModel(
        user_id=current_user.id,
        vehicle_id=vehicle_id,  # Can be None for general inquiries
        message=inquiry_data.message,
        phone=inquiry_data.phone or current_user.phone,
        email=inquiry_data.email or current_user.email,
        status="pending"
    )
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)
    
    # Convert inquiry to dict for proper serialization
    inquiry_dict = {
        "id": inquiry.id,
        "user_id": inquiry.user_id,
        "vehicle_id": inquiry.vehicle_id,
        "message": inquiry.message,
        "phone": inquiry.phone,
        "email": inquiry.email,
        "status": inquiry.status,
        "created_at": inquiry.created_at.isoformat() if inquiry.created_at else None,
        "updated_at": inquiry.updated_at.isoformat() if inquiry.updated_at else None,
    }
    
    return {
        "message": "Inquiry created successfully",
        "inquiry_id": inquiry.id,
        "inquiry": inquiry_dict
    }
