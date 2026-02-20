# Cars4everybody - Architecture Guide

**Understanding How All the Pieces Fit Together**

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     INTERNET (Users)                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                    [Browser]
                         │
            ┌────────────┴────────────┐
            │                         │
        ┌───▼────────────┐    ┌──────▼─────────┐
        │   FRONTEND     │    │    API CALLS   │
        │   (React)      │───────► (Axios)     │
        │                │    │                │
        │ - Components   │    └────┬───────────┘
        │ - Pages        │         │ HTTP
        │ - Store        │         │ (Port 3000)
        │ - Styles       │         │
        └────────────────┘    ┌────▼──────────────┐
                              │     BACKEND       │
                              │    (FastAPI)      │
                              │                   │
                              │ - Routes          │
                              │ - Models          │
                              │ - Validation      │
                              │ - Auth            │
                              │ (Port 8000)       │
                              └────┬──────────────┘
                                   │ SQL
                                   │
                              ┌────▼──────────────┐
                              │    DATABASE       │
                              │    (SQLite)       │
                              │                   │
                              │ - Vehicles        │
                              │ - Users           │
                              │ - Favorites       │
                              │ - Inquiries       │
                              └───────────────────┘
```

---

## Frontend Architecture

### Data Flow

```
User Action
    │
    ▼
Component (HomePage, InventoryPage, etc.)
    │
    ├─► useState (Local state)
    │
    ├─► useAuthStore (Global state - user info)
    │
    ├─► useVehicleStore (Global state - cars, favorites)
    │
    └─► API Service
        │
        ▼
    axios (makes HTTP request)
        │
        ▼
    Backend
        │
        ▼
    Response → Component → UI Update
```

### Component Hierarchy

```
App.tsx (Root)
├── Router
│   │
│   ├── Layout
│   │   ├── Header
│   │   ├── Footer
│   │   └── <Routes>
│   │
│   ├── HomePage
│   │   ├── VehicleCard (featured cars)
│   │   └── VehicleCard (featured cars)
│   │
│   ├── InventoryPage
│   │   ├── SearchFilters
│   │   └── VehicleCard x multiple
│   │
│   ├── LoginPage
│   │   └── Login Form
│   │
│   ├── FavoritesPage
│   │   └── VehicleCard x multiple
│   │
│   └── ContactPage
│       └── Contact Form
```

### State Management Layers

**Layer 1: Local Component State**
```
useState() - Data that only this component needs
Example: SearchFilters component remembers current filter values
```

**Layer 2: Global Application State (Zustand)**
```
useAuthStore - User login state
├── user (current user info)
├── token (authentication token)
└── Functions: login(), logout(), setUser()

useVehicleStore - Car data
├── vehicles (all loaded cars)
├── favorites (list of favorite car IDs)
└── Functions: addFavorite(), removeFavorite()
```

**Layer 3: Server State (Backend)**
```
Persistent data in database
Everything is saved to SQLite
```

---

## Backend Architecture

### Request Flow

```
1. Frontend sends request
   GET /api/vehicles?make=Toyota&price=20000
                     │
                     ▼
2. FastAPI Route Handler
   @router.get("/")
   async def list_vehicles(make: str = None, price: float = None):
                     │
                     ▼
3. Database Query
   SELECT * FROM vehicles WHERE make='Toyota' AND price <= 20000
                     │
                     ▼
4. SQLAlchemy ORM
   Converts SQL results to Python objects
                     │
                     ▼
5. Pydantic Validation
   Checks response matches schema
                     │
                     ▼
6. Return JSON Response
   [{"id": 1, "make": "Toyota", ...}, ...]
                     │
                     ▼
7. Frontend receives data
   Component updates UI
```

### API Layers

**Layer 1: Routes (Entry Points)**
```
File: backend/routes/vehicles.py

@router.get("/")
@router.post("/")
@router.put("/{id}")
@router.delete("/{id}")

These are the "doors" to the backend
Each route handles one specific task
```

**Layer 2: Schemas (Validation)**
```
File: backend/schemas/schemas.py

VehicleCreate - Rules for creating a car
VehicleUpdate - Rules for updating a car
User - User data structure
Token - Login token structure

These check that data is valid before processing
```

**Layer 3: Models (Database)**
```
File: backend/models/database.py

Vehicle - Car table
User - User table
Favorite - Saved cars table
Inquiry - User questions about cars

These define what data we store and how
```

**Layer 4: Utils (Helper Functions)**
```
File: backend/utils/auth.py

hash_password() - Secure password storage
verify_password() - Check password is correct
create_access_token() - Create login token
get_current_user() - Check user is logged in

These handle common tasks
```

---

## Database Schema

### Tables and Relationships

```
┌──────────────────────────────────┐
│          VEHICLES                │
├──────────────────────────────────┤
│ id (PRIMARY KEY)                 │
│ year, make, model, trim          │
│ vin, stock_number (UNIQUE)       │
│ price, mileage                   │
│ condition, color, transmission   │
│ engine, fuel_type, drivetrain    │
│ description, features            │
│ image_urls                       │
│ is_featured, is_available        │
│ created_at, updated_at           │
└──────────────────────────────────┘
         │                 ▲
         │                 │
    created by         liked by
         │                 │
         │            ┌────┴────────────┐
         │            │                 │
    ┌────▼─────────────┐    ┌───────────▼──────┐
    │      USERS       │    │    FAVORITES     │
    ├─────────────────┤    ├──────────────────┤
    │ id              │    │ id               │
    │ email           │◄───┤ user_id (FK)     │
    │ password_hash   │    │ vehicle_id (FK)  │
    │ first_name      │    │ created_at       │
    │ last_name       │    └──────────────────┘
    │ phone           │
    │ is_admin        │
    │ is_active       │
    │ created_at      │    ┌──────────────────┐
    │ updated_at      │    │   INQUIRIES      │
    │                 │◄───┤ id               │
    │                 │    │ user_id (FK)     │
    │                 │    │ vehicle_id (FK)  │
    │                 │    │ message          │
    │                 │    │ phone, email     │
    │                 │    │ status           │
    │                 │    │ created_at       │
    └─────────────────┘    └──────────────────┘

FK = Foreign Key (links to another table)
```

### Example Data

**VEHICLES Table:**
```
id | year | make   | model | price  | mileage | is_available
---|------|--------|-------|--------|---------|-------------
1  | 2022 | Toyota | Camry | 22000  | 45000   | TRUE
2  | 2023 | Honda  | Civic | 25000  | 12000   | TRUE
3  | 2021 | Ford   | Focus | 18000  | 67000   | FALSE
```

**USERS Table:**
```
id | email           | password_hash          | is_admin | is_active
---|-----------------|------------------------|----------|----------
1  | john@email.com  | $2b$12$abc123xyz...    | FALSE    | TRUE
2  | admin@email.com | $2b$12$def456uvw...    | TRUE     | TRUE
3  | jane@email.com  | $2b$12$ghi789rst...    | FALSE    | TRUE
```

**FAVORITES Table:**
```
id | user_id | vehicle_id | created_at
---|---------|------------|--------------------
1  | 1       | 1          | 2024-01-20 10:30:00
2  | 1       | 3          | 2024-01-20 10:35:00
3  | 2       | 2          | 2024-01-21 14:15:00
```

---

## API Routes Map

### Vehicle Routes
```
GET     /api/v1/vehicles
        └─ Get all cars with filters

GET     /api/v1/vehicles/{id}
        └─ Get one specific car

POST    /api/v1/vehicles
        └─ Create new car (admin only)

PUT     /api/v1/vehicles/{id}
        └─ Update car (admin only)

DELETE  /api/v1/vehicles/{id}
        └─ Remove car (admin only)

GET     /api/v1/vehicles/featured/list
        └─ Get featured cars
```

### Auth Routes
```
POST    /api/v1/auth/register
        └─ Create new user account

POST    /api/v1/auth/login
        └─ Login (get token)

POST    /api/v1/auth/logout
        └─ Logout

POST    /api/v1/auth/refresh-token
        └─ Get new token
```

### User Routes
```
GET     /api/v1/users/me
        └─ Get current user profile

PUT     /api/v1/users/me
        └─ Update user profile

GET     /api/v1/users/favorites
        └─ Get favorite cars

POST    /api/v1/users/favorites/{vehicle_id}
        └─ Add to favorites

DELETE  /api/v1/users/favorites/{vehicle_id}
        └─ Remove from favorites

GET     /api/v1/users/inquiries
        └─ Get user inquiries

POST    /api/v1/users/inquiries
        └─ Create inquiry about car
```

### Admin Routes
```
GET     /api/v1/admin/dashboard/stats
        └─ Get statistics

GET     /api/v1/admin/vehicles/all
        └─ List all vehicles

GET     /api/v1/admin/inquiries/all
        └─ List all inquiries

GET     /api/v1/admin/users/all
        └─ List all users

PUT     /api/v1/admin/inquiries/{id}/status
        └─ Update inquiry status
```

---

## Authentication Flow

### Login Process

```
1. User enters email & password
                │
                ▼
2. Frontend sends POST /auth/login
                │
                ▼
3. Backend checks:
   - Does user exist? (SELECT FROM users WHERE email=...)
   - Does password match? (verify_password)
                │
                ▼
4. Backend creates JWT token
   {"user_id": 1, "exp": 2024-02-24}
                │
                ▼
5. Backend returns:
   {"access_token": "eyJhbGci...", "user": {...}}
                │
                ▼
6. Frontend stores token in localStorage
   localStorage.setItem('access_token', token)
                │
                ▼
7. Frontend stores user in Zustand
   useAuthStore.login(user, token)
                │
                ▼
8. For future requests, frontend adds token:
   Headers: {"Authorization": "Bearer eyJhbGci..."}
                │
                ▼
9. Backend checks token is valid
   decode token → get user_id → verify still logged in
                │
                ▼
10. Backend processes request and returns data
```

### Token Usage

**When frontend makes requests:**
```typescript
// axios interceptor automatically adds token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

**Backend checks token:**
```python
@router.get("/users/me")
async def get_profile(current_user: str = Depends(get_current_user)):
    # get_current_user checks:
    # 1. Is Authorization header present?
    # 2. Does it have "Bearer" prefix?
    # 3. Is token valid and not expired?
    # 4. Is user still in database?
    
    return user_data
```

---

## Data Validation Flow

### Frontend → Backend

```
Frontend sends:
{
  "year": 2022,
  "make": "Toyota",
  "model": "Camry",
  "price": 25000
}
                │
                ▼
Backend receives in route:
async def create_vehicle(vehicle: VehicleCreate):
                │
                ▼
Pydantic automatically validates:
✓ year is an integer
✓ make is a string
✓ model is a string
✓ price is a float
                │
                ▼
If validation fails:
→ Return 422 Unprocessable Entity
→ Include error details
→ Frontend shows error to user
                │
                ▼
If validation passes:
→ Create database record
→ Return created vehicle
→ Frontend shows success
```

---

## File Organization Philosophy

**By Feature (Frontend):**
```
components/      ← Visual pieces
pages/          ← Full screens
services/       ← Backend communication
store/          ← Remember data
types/          ← Data shapes
hooks/          ← Reusable logic
utils/          ← Helper functions
```

**By Layer (Backend):**
```
routes/         ← What requests to handle
models/         ← What data to store
schemas/        ← How to validate data
utils/          ← How to do common tasks
```

**This organization makes it easy to find things:**
- Want to add a new page? → Check pages/
- Want to call an API? → Check services/
- Want to add database field? → Check models/
- Want to add validation? → Check schemas/

---

## Scaling The Application

**This architecture supports:**

1. **Multiple Pages**
   - Each gets its own file in pages/
   - Each uses components from components/

2. **Multiple Roles**
   - User (regular customer)
   - Admin (can manage cars)
   - Can add more roles in models

3. **Multiple Features**
   - Each feature gets routes in backend/routes/
   - Each feature gets pages in frontend/pages/

4. **Database Growth**
   - SQLite can handle hundreds of thousands of records
   - Can upgrade to PostgreSQL or MySQL later

5. **User Growth**
   - FastAPI handles thousands of concurrent users
   - Can add caching, load balancing later

---

## Summary

**Frontend:**
- User clicks → Component updates → Calls API → Shows result

**Backend:**
- Receives request → Validates data → Queries database → Returns response

**Database:**
- Stores all data persistently

**Together they work as:**
- User action → Frontend → Backend → Database → Response → Frontend → User sees update

This circular flow is the foundation of the entire application!

---

For detailed code explanations, see **BEGINNER_GUIDE.md**
