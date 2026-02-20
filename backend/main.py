from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from database import engine
from models.database import Base
from seed_data import seed_database

# Initialize database and startup tasks
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Application starting up...")
    # Create all tables
    Base.metadata.create_all(bind=engine)
    print("✓ Database tables created")
    # Seed sample data if needed
    seed_database()
    yield
    # Shutdown
    print("Application shutting down...")

app = FastAPI(
    title="Cars4everybody API",
    description="Automotive inventory management system",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routers
from routes import vehicles, auth, users, admin, purchases

# Include routers
app.include_router(vehicles.router, prefix="/api/v1/vehicles", tags=["vehicles"])
app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/v1/users", tags=["users"])
app.include_router(admin.router, prefix="/api/v1/admin", tags=["admin"])
app.include_router(purchases.router, prefix="/api/v1/purchases", tags=["purchases"])

@app.get("/")
async def root():
    return {
        "message": "Welcome to Cars4everybody API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "Cars4everybody API"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
