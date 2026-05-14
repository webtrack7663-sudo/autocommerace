from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta
from sqlalchemy import func
import secrets
import string
from models.database import Purchase, Vehicle, User as UserModel
from database import SessionLocal
from utils.auth import get_password_hash

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def generate_random_password(length=12):
    """Generate a secure random password (max 72 bytes for bcrypt compatibility)"""
    # Bcrypt limit is 72 bytes, so ensure password is within limit
    # Using 12 characters is safe (each char is 1 byte for ASCII)
    max_length = min(length, 72)  # Ensure we don't exceed bcrypt's 72-byte limit
    alphabet = string.ascii_letters + string.digits + "!@#$%^&*"
    password = ''.join(secrets.choice(alphabet) for i in range(max_length))
    return password

@router.post("/")
async def create_purchase(purchase_data: dict, db: Session = Depends(get_db)):
    """Record a new vehicle purchase and automatically create user account if needed"""
    try:
        customer_email = purchase_data.get("customer_email")
        customer_name = purchase_data.get("customer_name", "").split()
        first_name = customer_name[0] if customer_name else ""
        last_name = " ".join(customer_name[1:]) if len(customer_name) > 1 else ""
        
        # Check if user already exists
        user = db.query(UserModel).filter(UserModel.email == customer_email).first()
        password = None
        
        if not user:
            # Generate random password
            password = generate_random_password()
            hashed_password = get_password_hash(password)
            
            # Create new user account
            user = UserModel(
                email=customer_email,
                password_hash=hashed_password,
                first_name=first_name,
                last_name=last_name,
                phone=purchase_data.get("customer_phone"),
                is_admin=False,
                is_active=True
            )
            db.add(user)
            db.flush()  # Flush to get user ID
        
        # Create purchase record
        db_purchase = Purchase(
            vehicle_id=purchase_data.get("vehicle_id"),
            customer_name=purchase_data.get("customer_name"),
            customer_email=customer_email,
            customer_phone=purchase_data.get("customer_phone"),
            address=purchase_data.get("address"),
            city=purchase_data.get("city"),
            state=purchase_data.get("state"),
            zip_code=purchase_data.get("zip_code"),
            purchase_price=purchase_data.get("purchase_price"),
            payment_status="completed",
            order_status="pending"
        )
        db.add(db_purchase)
        db.commit()
        db.refresh(db_purchase)
        
        response = {
            "success": True,
            "purchase_id": db_purchase.id,
            "user_created": password is not None,
            "user_id": user.id
        }
        
        # Include password only if user was just created
        if password:
            response["password"] = password
            response["message"] = "User account created successfully. Please save your password to login and check order status."
        
        return response
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/")
async def get_purchases(db: Session = Depends(get_db)):
    """Get all purchases"""
    purchases = db.query(Purchase).order_by(Purchase.created_at.desc()).all()
    return purchases

@router.get("/{purchase_id}")
async def get_purchase(purchase_id: int, db: Session = Depends(get_db)):
    """Get a specific purchase"""
    purchase = db.query(Purchase).filter(Purchase.id == purchase_id).first()
    if not purchase:
        raise HTTPException(status_code=404, detail="Purchase not found")
    return purchase

@router.put("/{purchase_id}")
async def update_purchase(purchase_id: int, update_data: dict, db: Session = Depends(get_db)):
    """Update purchase status"""
    purchase = db.query(Purchase).filter(Purchase.id == purchase_id).first()
    if not purchase:
        raise HTTPException(status_code=404, detail="Purchase not found")
    
    if "order_status" in update_data:
        purchase.order_status = update_data["order_status"]
    if "payment_status" in update_data:
        purchase.payment_status = update_data["payment_status"]
    if "notes" in update_data:
        purchase.notes = update_data["notes"]
    
    purchase.updated_at = datetime.utcnow()
    db.add(purchase)
    db.commit()
    db.refresh(purchase)
    return purchase

@router.get("/reports/summary")
async def get_sales_summary(db: Session = Depends(get_db)):
    """Get sales summary report"""
    total_sales = db.query(func.count(Purchase.id)).scalar() or 0
    total_revenue = db.query(func.sum(Purchase.purchase_price)).scalar() or 0
    
    # Sales by status
    pending = db.query(func.count(Purchase.id)).filter(Purchase.order_status == "pending").scalar() or 0
    processing = db.query(func.count(Purchase.id)).filter(Purchase.order_status == "processing").scalar() or 0
    shipped = db.query(func.count(Purchase.id)).filter(Purchase.order_status == "shipped").scalar() or 0
    delivered = db.query(func.count(Purchase.id)).filter(Purchase.order_status == "delivered").scalar() or 0
    
    # Last 7 days sales
    week_ago = datetime.utcnow() - timedelta(days=7)
    weekly_sales = db.query(func.count(Purchase.id)).filter(Purchase.created_at >= week_ago).scalar() or 0
    
    return {
        "total_sales": total_sales,
        "total_revenue": total_revenue,
        "order_status": {
            "pending": pending,
            "processing": processing,
            "shipped": shipped,
            "delivered": delivered
        },
        "weekly_sales": weekly_sales
    }
