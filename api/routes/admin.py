from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from schemas.schemas import User, Vehicle, Inquiry
from models.database import (
    User as UserModel,
    Vehicle as VehicleModel,
    Inquiry as InquiryModel,
    Favorite as FavoriteModel,
    Purchase as PurchaseModel
)
from utils.auth import get_current_admin_user, get_db
from datetime import datetime
from pydantic import BaseModel

router = APIRouter()

class StatusUpdate(BaseModel):
    status: str

@router.get("/dashboard/stats")
async def get_admin_stats(
    current_user = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """
    Get admin dashboard statistics
    """
    total_vehicles = db.query(func.count(VehicleModel.id)).scalar() or 0
    total_users = db.query(func.count(UserModel.id)).scalar() or 0
    total_inquiries = db.query(func.count(InquiryModel.id)).scalar() or 0
    featured_vehicles = db.query(func.count(VehicleModel.id)).filter(
        VehicleModel.is_featured == True
    ).scalar() or 0
    available_vehicles = db.query(func.count(VehicleModel.id)).filter(
        VehicleModel.is_available == True
    ).scalar() or 0
    total_favorites = db.query(func.count(FavoriteModel.id)).scalar() or 0
    total_purchases = db.query(func.count(PurchaseModel.id)).scalar() or 0
    
    # Pending inquiries
    pending_inquiries = db.query(func.count(InquiryModel.id)).filter(
        InquiryModel.status == "pending"
    ).scalar() or 0
    
    # Revenue from purchases
    total_revenue = db.query(func.sum(PurchaseModel.purchase_price)).scalar() or 0
    
    return {
        "total_vehicles": total_vehicles,
        "available_vehicles": available_vehicles,
        "featured_vehicles": featured_vehicles,
        "total_users": total_users,
        "total_inquiries": total_inquiries,
        "pending_inquiries": pending_inquiries,
        "total_favorites": total_favorites,
        "total_purchases": total_purchases,
        "total_revenue": float(total_revenue) if total_revenue else 0.0
    }

@router.get("/vehicles/all", response_model=List[Vehicle])
async def admin_list_all_vehicles(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_user = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """
    List all vehicles for admin with pagination
    """
    vehicles = db.query(VehicleModel).order_by(
        VehicleModel.created_at.desc()
    ).offset(skip).limit(limit).all()
    return vehicles

@router.get("/inquiries/all", response_model=List[dict])
async def admin_list_inquiries(
    skip: int = Query(0, ge=0),
    limit: int = Query(1000, ge=1, le=10000),
    status_filter: Optional[str] = Query(None, description="Filter by status: pending, responded, closed"),
    current_user = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """
    List all inquiries for admin with user and vehicle details
    """
    query = db.query(InquiryModel)
    
    if status_filter:
        query = query.filter(InquiryModel.status == status_filter)
    
    inquiries = query.order_by(
        InquiryModel.created_at.desc()
    ).offset(skip).limit(limit).all()
    
    result = []
    for inquiry in inquiries:
        user = db.query(UserModel).filter(UserModel.id == inquiry.user_id).first()
        vehicle = None
        vehicle_dict = None
        if inquiry.vehicle_id:
            vehicle = db.query(VehicleModel).filter(VehicleModel.id == inquiry.vehicle_id).first()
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
            "user": {
                "id": user.id,
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "phone": user.phone
            } if user else None,
            "vehicle": vehicle_dict
        })
    
    return result

@router.get("/users/all", response_model=List[User])
async def admin_list_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_user = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """
    List all users for admin
    """
    users = db.query(UserModel).order_by(
        UserModel.created_at.desc()
    ).offset(skip).limit(limit).all()
    return users

@router.put("/inquiries/{inquiry_id}/status")
async def update_inquiry_status(
    inquiry_id: int,
    status_update: StatusUpdate,
    current_user = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """
    Update inquiry status (pending, responded, closed)
    """
    inquiry = db.query(InquiryModel).filter(InquiryModel.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Inquiry not found"
        )
    
    valid_statuses = ["pending", "responded", "closed"]
    if status_update.status not in valid_statuses:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid status. Must be one of: {', '.join(valid_statuses)}"
        )
    
    inquiry.status = status_update.status
    inquiry.updated_at = datetime.utcnow()
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)
    
    return {
        "message": f"Inquiry {inquiry_id} status updated to {status_update.status}",
        "inquiry": inquiry
    }

@router.post("/init-db")
async def initialize_database():
    """
    Initialize database tables and seed data.
    Useful for Vercel deployment after connecting a new Postgres DB.
    """
    from database import engine
    from seed_data import seed_database
    from models.database import Base
    import traceback
    
    try:
        # Create tables
        Base.metadata.create_all(bind=engine)
        
        # Seed data
        seed_database()
        
        return {"status": "success", "message": "Database initialized and seeded successfully."}
    except Exception as e:
        error_details = traceback.format_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database initialization failed: {str(e)}\n\nDetails: {error_details}"
        )
