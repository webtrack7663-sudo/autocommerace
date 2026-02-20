"""
Seed script to populate database with sample automotive inventory
"""

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models.database import Base, Vehicle

DATABASE_URL = "sqlite:///./cars4everybody.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
Base.metadata.create_all(bind=engine)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

SAMPLE_VEHICLES = [
    {
        "year": 2023,
        "make": "Toyota",
        "model": "Camry",
        "trim": "LE",
        "price": 28500,
        "mileage": 15000,
        "condition": "used",
        "color": "Silver",
        "interior_color": "Black",
        "transmission": "Automatic",
        "engine": "2.5L 4-Cylinder",
        "fuel_type": "Gasoline",
        "mpg_city": 28,
        "mpg_highway": 39,
        "vin": "4T1BF1AK5CU123456",
        "stock_number": "2023CAM001",
        "description": "Low mileage Camry with excellent condition. Well-maintained sedan perfect for families.",
        "features": "Bluetooth, Backup Camera, Lane Departure Warning, Adaptive Cruise Control, Apple CarPlay, Android Auto",
        "image_urls": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500&h=400&fit=crop",
        "is_featured": True,
    },
    {
        "year": 2022,
        "make": "Honda",
        "model": "Civic",
        "trim": "EX",
        "price": 24900,
        "mileage": 22000,
        "condition": "used",
        "color": "Blue",
        "interior_color": "Gray",
        "transmission": "CVT",
        "engine": "1.5L 4-Cylinder",
        "fuel_type": "Gasoline",
        "mpg_city": 33,
        "mpg_highway": 42,
        "vin": "2HGCV1F32NH123456",
        "stock_number": "2022CIV001",
        "description": "Sporty Honda Civic with modern features and excellent fuel economy. Perfect commuter vehicle.",
        "features": "Apple CarPlay, Android Auto, Sunroof, Heated Seats, Backup Camera, Cruise Control",
        "image_urls": "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&h=400&fit=crop",
        "is_featured": True,
    },
    {
        "year": 2023,
        "make": "Ford",
        "model": "F-150",
        "trim": "XLT",
        "price": 42000,
        "mileage": 12000,
        "condition": "used",
        "color": "Black",
        "interior_color": "Black",
        "transmission": "Automatic",
        "engine": "3.5L V6",
        "fuel_type": "Gasoline",
        "mpg_city": 21,
        "mpg_highway": 26,
        "vin": "1FTFW1E57KFC12345",
        "stock_number": "2023FOR001",
        "description": "Premium Ford F-150 truck with towing package. Ideal for work and recreation.",
        "features": "Towing Package, Bed Liner, Backup Camera, Power Windows, Remote Start, Trailer Control",
        "image_urls": "https://images.unsplash.com/photo-1533473359331-35effcc5be5f?w=500&h=400&fit=crop",
        "is_featured": True,
    },
    {
        "year": 2021,
        "make": "Chevrolet",
        "model": "Malibu",
        "trim": "LT",
        "price": 22500,
        "mileage": 35000,
        "condition": "used",
        "color": "White",
        "interior_color": "Black",
        "transmission": "Automatic",
        "engine": "1.5L 4-Cylinder",
        "fuel_type": "Gasoline",
        "mpg_city": 27,
        "mpg_highway": 38,
        "vin": "1G1ZD5ST0MF109186",
        "stock_number": "2021CHE001",
        "description": "Reliable Chevrolet Malibu with good fuel economy and comfortable interior.",
        "features": "Bluetooth, USB Charging, Backup Camera, OnStar Service, Lane Assist, Forward Collision Alert",
        "image_urls": "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=400&fit=crop",
        "is_featured": False,
    },
    {
        "year": 2022,
        "make": "Hyundai",
        "model": "Elantra",
        "trim": "SE",
        "price": 20500,
        "mileage": 28000,
        "condition": "used",
        "color": "Red",
        "interior_color": "Black",
        "transmission": "Automatic",
        "engine": "2.0L 4-Cylinder",
        "fuel_type": "Gasoline",
        "mpg_city": 32,
        "mpg_highway": 41,
        "vin": "KMHEC4A46NU123456",
        "stock_number": "2022HYU001",
        "description": "Fuel-efficient Hyundai Elantra with low mileage and modern technology.",
        "features": "Touchscreen, Bluetooth, Backup Camera, Forward Collision Warning, Lane Keeping Assist",
        "image_urls": "https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=500&h=400&fit=crop",
        "is_featured": False,
    },
    {
        "year": 2023,
        "make": "Mazda",
        "model": "CX-5",
        "trim": "Preferred",
        "price": 32000,
        "mileage": 18000,
        "condition": "used",
        "color": "Dark Blue",
        "interior_color": "Tan",
        "transmission": "Automatic",
        "engine": "2.5L 4-Cylinder",
        "fuel_type": "Gasoline",
        "mpg_city": 28,
        "mpg_highway": 36,
        "vin": "JM2BL2SA9D7123456",
        "stock_number": "2023MAZ001",
        "description": "Stylish Mazda CX-5 with premium features and AWD for all-weather capability.",
        "features": "AWD, Power Liftgate, Leather Seats, Heated Front Seats, Bose Sound, Navigation",
        "image_urls": "https://images.unsplash.com/photo-1606394603202-d7e8b7f1d2ac?w=500&h=400&fit=crop",
        "is_featured": True,
    },
    {
        "year": 2020,
        "make": "Nissan",
        "model": "Altima",
        "trim": "SV",
        "price": 18900,
        "mileage": 42000,
        "condition": "used",
        "color": "Gray",
        "interior_color": "Black",
        "transmission": "CVT",
        "engine": "2.5L 4-Cylinder",
        "fuel_type": "Gasoline",
        "mpg_city": 28,
        "mpg_highway": 39,
        "vin": "1N4BL4EV0LC143577",
        "stock_number": "2020NIS001",
        "description": "Budget-friendly Nissan Altima with solid reliability and reasonable mileage.",
        "features": "Bluetooth, Backup Camera, Cruise Control, Power Windows/Locks, AUX Input",
        "image_urls": "https://images.unsplash.com/photo-1606664515524-2ddc6298996f?w=500&h=400&fit=crop",
        "is_featured": False,
    },
    {
        "year": 2022,
        "make": "Kia",
        "model": "Sportage",
        "trim": "EX",
        "price": 28500,
        "mileage": 24000,
        "condition": "used",
        "color": "Silver",
        "interior_color": "Black",
        "transmission": "Automatic",
        "engine": "2.0L 4-Cylinder Turbo",
        "fuel_type": "Gasoline",
        "mpg_city": 26,
        "mpg_highway": 32,
        "vin": "KNDP24AU3N7123456",
        "stock_number": "2022KIA001",
        "description": "Powerful Kia Sportage with turbocharged engine and modern safety features.",
        "features": "Turbo Engine, Touchscreen Navigation, Backup Camera, Lane Keep Assist, Blind Spot Detection",
        "image_urls": "https://images.unsplash.com/photo-1606611012783-6b7f99a9e7b3?w=500&h=400&fit=crop",
        "is_featured": True,
    },
    {
        "year": 2023,
        "make": "Subaru",
        "model": "Outback",
        "trim": "Premium",
        "price": 35500,
        "mileage": 16000,
        "condition": "used",
        "color": "Green",
        "interior_color": "Beige",
        "transmission": "CVT",
        "engine": "2.5L 4-Cylinder",
        "fuel_type": "Gasoline",
        "mpg_city": 26,
        "mpg_highway": 33,
        "vin": "4S4BSAHC9D3123456",
        "stock_number": "2023SUB001",
        "description": "Adventure-ready Subaru Outback with AWD capability and premium interior.",
        "features": "AWD, EyeSight Driver Assist, Leather Seats, Panoramic Sunroof, Heated Seats, Hill Descent Control",
        "image_urls": "https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=500&h=400&fit=crop",
        "is_featured": False,
    },
    {
        "year": 2021,
        "make": "Volkswagen",
        "model": "Jetta",
        "trim": "S",
        "price": 19500,
        "mileage": 38000,
        "condition": "used",
        "color": "Pearl White",
        "interior_color": "Black",
        "transmission": "Automatic",
        "engine": "1.4L 4-Cylinder Turbo",
        "fuel_type": "Gasoline",
        "mpg_city": 28,
        "mpg_highway": 38,
        "vin": "3VWF21C02MM123456",
        "stock_number": "2021VWG001",
        "description": "Affordable Volkswagen Jetta with turbocharged engine. Great value for money.",
        "features": "Turbo Engine, 6-Speed Automatic, Bluetooth, USB Port, Backup Camera, Air Conditioning",
        "image_urls": "https://images.unsplash.com/photo-1605559424843-9e4c3ca3806d?w=500&h=400&fit=crop",
        "is_featured": False,
    },
]


def seed_database():
    """Add sample vehicles to database"""
    db = SessionLocal()
    
    try:
        existing_count = db.query(Vehicle).count()
        if existing_count > 0:
            print(f"✓ Database already has {existing_count} vehicles.")
            return
        
        print("Adding sample vehicles to database...")
        for vehicle_data in SAMPLE_VEHICLES:
            vehicle = Vehicle(**vehicle_data)
            db.add(vehicle)
        
        db.commit()
        print(f"✓ Successfully added {len(SAMPLE_VEHICLES)} vehicles")
        
    except Exception as e:
        print(f"Error seeding database: {e}")
        import traceback
        traceback.print_exc()
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
