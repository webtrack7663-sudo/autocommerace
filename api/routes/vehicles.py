from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from typing import List, Optional
from schemas.schemas import VehicleCreate, VehicleUpdate, Vehicle
from models.database import Vehicle as VehicleModel
from database import SessionLocal

router = APIRouter()

# Database session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[Vehicle])
async def list_vehicles(
    skip: int = 0,
    limit: int = 50,
    make: Optional[str] = None,
    model: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    year_from: Optional[int] = None,
    year_to: Optional[int] = None,
    condition: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    List all vehicles with optional filters
    """
    query = db.query(VehicleModel)
    
    if make:
        query = query.filter(VehicleModel.make.ilike(f"%{make}%"))
    if model:
        query = query.filter(VehicleModel.model.ilike(f"%{model}%"))
    if min_price is not None:
        query = query.filter(VehicleModel.price >= min_price)
    if max_price is not None:
        query = query.filter(VehicleModel.price <= max_price)
    if year_from is not None:
        query = query.filter(VehicleModel.year >= year_from)
    if year_to is not None:
        query = query.filter(VehicleModel.year <= year_to)
    if condition:
        query = query.filter(VehicleModel.condition == condition)
    
    vehicles = query.offset(skip).limit(limit).all()
    return vehicles

@router.get("/featured", response_model=List[Vehicle])
async def get_featured_vehicles(db: Session = Depends(get_db)):
    """
    Get featured vehicles
    """
    vehicles = db.query(VehicleModel).filter(VehicleModel.is_featured == True).limit(8).all()
    return vehicles

@router.get("/{vehicle_id}", response_model=Vehicle)
async def get_vehicle(vehicle_id: int, db: Session = Depends(get_db)):
    """
    Get a specific vehicle by ID
    """
    vehicle = db.query(VehicleModel).filter(VehicleModel.id == vehicle_id).first()
    if not vehicle:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle not found")
    return vehicle

@router.post("/", response_model=Vehicle)
async def create_vehicle(vehicle: VehicleCreate, db: Session = Depends(get_db)):
    """
    Create a new vehicle (Admin only)
    """
    db_vehicle = VehicleModel(**vehicle.dict())
    db.add(db_vehicle)
    db.commit()
    db.refresh(db_vehicle)
    return db_vehicle

@router.put("/{vehicle_id}", response_model=Vehicle)
async def update_vehicle(vehicle_id: int, vehicle: VehicleUpdate, db: Session = Depends(get_db)):
    """
    Update a vehicle (Admin only)
    """
    db_vehicle = db.query(VehicleModel).filter(VehicleModel.id == vehicle_id).first()
    if not db_vehicle:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle not found")
    
    update_data = vehicle.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_vehicle, field, value)
    
    db.add(db_vehicle)
    db.commit()
    db.refresh(db_vehicle)
    return db_vehicle

@router.delete("/{vehicle_id}")
async def delete_vehicle(vehicle_id: int, db: Session = Depends(get_db)):
    """
    Delete a vehicle (Admin only)
    """
    db_vehicle = db.query(VehicleModel).filter(VehicleModel.id == vehicle_id).first()
    if not db_vehicle:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle not found")
    
    db.delete(db_vehicle)
    db.commit()
    return {"message": f"Vehicle {vehicle_id} deleted"}
