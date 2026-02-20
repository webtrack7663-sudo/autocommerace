# Cars4everybody - API Documentation

**Complete Guide to All Endpoints (For Beginners)**

## What is an API?

An API is like a restaurant:
- **You** are the customer (frontend)
- **Restaurant** is the server (backend)
- **Menu** lists what you can order (API endpoints)
- **Order** is your request (HTTP request)
- **Food** is the response (JSON data)

---

## HTTP Methods Explained

There are 4 main HTTP methods (like different actions):

| Method | What it Does | Restaurant Analogy |
|--------|--------------|-------------------|
| GET | Retrieve data | "Can I see the menu?" |
| POST | Create new data | "I want to place an order" |
| PUT | Update existing data | "I want to change my order" |
| DELETE | Remove data | "Cancel my order" |

---

## Testing API Endpoints

### Method 1: Using Browser URL (GET only)

```
Open in browser: http://localhost:8000/api/v1/vehicles
```

### Method 2: Using Swagger UI (Easiest)

```
Open in browser: http://localhost:8000/docs
Click "Try it out"
Click "Execute"
```

### Method 3: Using cURL (Terminal)

```bash
curl http://localhost:8000/api/v1/vehicles
```

### Method 4: Using Postman (App)

Download Postman → Create request → Test endpoints

---

## Vehicles Endpoints

### 1. Get All Vehicles

**What it does:** Shows all cars with optional filters

**How to use:**
```
GET /api/v1/vehicles
```

**Parameters (optional):**
```
skip=0              # Start from which car (0 = first)
limit=50            # How many cars to return
make=Toyota         # Filter by brand
model=Camry         # Filter by model
min_price=10000     # Minimum price
max_price=30000     # Maximum price
year_from=2020      # From what year
year_to=2024        # Until what year
condition=used      # new, used, or certified
```

**Example requests:**

```
GET /api/v1/vehicles
→ Get first 50 cars

GET /api/v1/vehicles?make=Toyota
→ Get all Toyota cars

GET /api/v1/vehicles?make=Honda&max_price=25000
→ Get Honda cars under $25,000

GET /api/v1/vehicles?year_from=2022&year_to=2024
→ Get cars from 2022-2024
```

**Response (Success - 200):**
```json
{
  "message": "Vehicle list endpoint",
  "filters": {
    "make": "Toyota",
    "model": null,
    "min_price": null,
    "max_price": null
  }
}
```

**Frontend code:**
```typescript
const { data } = await vehicleService.getVehicles({
  make: 'Toyota',
  max_price: 25000
})
```

---

### 2. Get One Specific Vehicle

**What it does:** Shows details of one car

**How to use:**
```
GET /api/v1/vehicles/{id}
```

**Parameters:**
```
{id}    # Car ID (e.g., 1, 5, 100)
```

**Example:**
```
GET /api/v1/vehicles/1
→ Get car with ID 1
```

**Response (Success - 200):**
```json
{
  "message": "Vehicle 1 details"
}
```

**Frontend code:**
```typescript
const { data } = await vehicleService.getVehicleById(1)
```

---

### 3. Create New Vehicle (Admin Only)

**What it does:** Add a new car to inventory

**How to use:**
```
POST /api/v1/vehicles
```

**Required authentication:** Admin token in Authorization header

**Send data:**
```json
{
  "year": 2024,
  "make": "Toyota",
  "model": "Camry",
  "trim": "LE",
  "vin": "4T1BF1EK0CU123456",
  "stock_number": "STOCK001",
  "price": 25000,
  "mileage": 5000,
  "condition": "new",
  "body_type": "Sedan",
  "color": "Blue",
  "interior_color": "Black",
  "transmission": "Automatic",
  "engine": "2.5L 4-Cyl",
  "fuel_type": "Gasoline",
  "drivetrain": "FWD",
  "mpg_city": 28,
  "mpg_highway": 35,
  "description": "New Toyota Camry in excellent condition",
  "features": "[\"Air Conditioning\", \"Power Windows\"]",
  "image_urls": "[\"image1.jpg\", \"image2.jpg\"]",
  "is_featured": true,
  "is_available": true
}
```

**Response (Success - 201):**
```json
{
  "message": "Vehicle created",
  "data": {
    "id": 5,
    "year": 2024,
    "make": "Toyota",
    "model": "Camry",
    ...
  }
}
```

**Frontend code:**
```typescript
const { data } = await vehicleService.createVehicle({
  year: 2024,
  make: 'Toyota',
  model: 'Camry',
  price: 25000,
  // ... other fields
})
```

---

### 4. Update Vehicle (Admin Only)

**What it does:** Change car details

**How to use:**
```
PUT /api/v1/vehicles/{id}
```

**Parameters:**
```
{id}    # Car ID to update
```

**Send data (all optional):**
```json
{
  "price": 23000,
  "mileage": 6000,
  "is_featured": false,
  "is_available": true
}
```

**Response (Success - 200):**
```json
{
  "message": "Vehicle 1 updated",
  "data": { ... }
}
```

**Frontend code:**
```typescript
await vehicleService.updateVehicle(1, {
  price: 23000,
  is_featured: false
})
```

---

### 5. Delete Vehicle (Admin Only)

**What it does:** Remove car from inventory

**How to use:**
```
DELETE /api/v1/vehicles/{id}
```

**Parameters:**
```
{id}    # Car ID to delete
```

**Example:**
```
DELETE /api/v1/vehicles/5
→ Delete car with ID 5
```

**Response (Success - 200):**
```json
{
  "message": "Vehicle 5 deleted"
}
```

**Frontend code:**
```typescript
await vehicleService.deleteVehicle(5)
```

---

### 6. Get Featured Vehicles

**What it does:** Show cars marked as featured

**How to use:**
```
GET /api/v1/vehicles/featured/list
```

**No parameters needed**

**Response (Success - 200):**
```json
{
  "message": "Featured vehicles list"
}
```

**Frontend code:**
```typescript
const { data } = await vehicleService.getFeaturedVehicles()
```

---

## Authentication Endpoints

### 1. Register New User

**What it does:** Create new account

**How to use:**
```
POST /api/v1/auth/register
```

**Send data:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Response (Success - 201):**
```json
{
  "id": 1,
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "is_active": true,
  "is_admin": false,
  "created_at": "2024-01-20T10:30:00"
}
```

**Response (Failed - 400):**
```json
{
  "detail": "Email already registered"
}
```

**Frontend code:**
```typescript
await authService.register(
  'john@example.com',
  'securePassword123',
  'John',
  'Doe'
)
```

---

### 2. Login

**What it does:** Get access token to use authenticated endpoints

**How to use:**
```
POST /api/v1/auth/login
```

**Send data:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (Success - 200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "first_name": "John",
    "is_admin": false
  }
}
```

**Response (Failed - 401):**
```json
{
  "detail": "Invalid email or password"
}
```

**Frontend code:**
```typescript
const { data } = await authService.login(
  'john@example.com',
  'securePassword123'
)

// Save token and user
useAuthStore.login(data.user, data.access_token)
```

---

### 3. Logout

**What it does:** Invalidate current session

**How to use:**
```
POST /api/v1/auth/logout
```

**Requires:** Authorization header with token

**Response (Success - 200):**
```json
{
  "message": "Logged out successfully"
}
```

**Frontend code:**
```typescript
await authService.logout()
useAuthStore.logout()
```

---

### 4. Refresh Token

**What it does:** Get new token when current one expires

**How to use:**
```
POST /api/v1/auth/refresh-token
```

**Send data:**
```json
{
  "refresh_token": "eyJhbGci..."
}
```

**Response (Success - 200):**
```json
{
  "access_token": "eyJhbGci...",
  "token_type": "bearer"
}
```

---

## User Endpoints

### 1. Get Current User Profile

**What it does:** Show logged-in user's info

**How to use:**
```
GET /api/v1/users/me
```

**Requires:** Authorization header with token

**Response (Success - 200):**
```json
{
  "id": 1,
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "phone": "555-1234",
  "is_active": true,
  "is_admin": false
}
```

**Response (Failed - 401):**
```json
{
  "detail": "Could not validate credentials"
}
```

**Frontend code:**
```typescript
const { data } = await userService.getCurrentUser()
```

---

### 2. Update User Profile

**What it does:** Change user information

**How to use:**
```
PUT /api/v1/users/me
```

**Requires:** Authorization header with token

**Send data (all optional):**
```json
{
  "first_name": "John",
  "last_name": "Smith",
  "phone": "555-5678",
  "email": "john.smith@example.com"
}
```

**Response (Success - 200):**
```json
{
  "id": 1,
  "email": "john.smith@example.com",
  "first_name": "John",
  "last_name": "Smith",
  "phone": "555-5678",
  "is_active": true
}
```

**Frontend code:**
```typescript
await userService.updateProfile({
  phone: '555-5678',
  first_name: 'John'
})
```

---

### 3. Get User's Favorite Cars

**What it does:** Show all cars user saved

**How to use:**
```
GET /api/v1/users/favorites
```

**Requires:** Authorization header with token

**Response (Success - 200):**
```json
{
  "message": "User favorites",
  "user_id": 1,
  "favorites": [
    {
      "id": 1,
      "vehicle_id": 5,
      "created_at": "2024-01-20T10:30:00"
    }
  ]
}
```

**Frontend code:**
```typescript
const { data } = await userService.getFavorites()
```

---

### 4. Add Car to Favorites

**What it does:** Save a car to favorites

**How to use:**
```
POST /api/v1/users/favorites/{vehicle_id}
```

**Parameters:**
```
{vehicle_id}    # ID of car to favorite
```

**Requires:** Authorization header with token

**Example:**
```
POST /api/v1/users/favorites/5
→ Add car 5 to favorites
```

**Response (Success - 201):**
```json
{
  "message": "Vehicle 5 added to favorites"
}
```

**Response (Failed - 409):**
```json
{
  "detail": "Vehicle already in favorites"
}
```

**Frontend code:**
```typescript
await userService.addFavorite(5)
```

---

### 5. Remove Car from Favorites

**What it does:** Unsave a car from favorites

**How to use:**
```
DELETE /api/v1/users/favorites/{vehicle_id}
```

**Parameters:**
```
{vehicle_id}    # ID of car to remove
```

**Requires:** Authorization header with token

**Example:**
```
DELETE /api/v1/users/favorites/5
→ Remove car 5 from favorites
```

**Response (Success - 200):**
```json
{
  "message": "Vehicle 5 removed from favorites"
}
```

**Frontend code:**
```typescript
await userService.removeFavorite(5)
```

---

### 6. Get User's Inquiries

**What it does:** Show all questions user asked about cars

**How to use:**
```
GET /api/v1/users/inquiries
```

**Requires:** Authorization header with token

**Response (Success - 200):**
```json
{
  "message": "User inquiries",
  "user_id": 1,
  "inquiries": [
    {
      "id": 1,
      "vehicle_id": 5,
      "message": "Is this car still available?",
      "status": "pending"
    }
  ]
}
```

**Frontend code:**
```typescript
const { data } = await userService.getInquiries()
```

---

### 7. Create Inquiry About Car

**What it does:** Send message asking about a car

**How to use:**
```
POST /api/v1/users/inquiries
```

**Requires:** Authorization header with token

**Send data:**
```json
{
  "vehicle_id": 5,
  "message": "Is this car still available? Can I see more photos?",
  "phone": "555-1234",
  "email": "john@example.com"
}
```

**Response (Success - 201):**
```json
{
  "id": 1,
  "user_id": 1,
  "vehicle_id": 5,
  "message": "Is this car still available?",
  "status": "pending",
  "created_at": "2024-01-20T10:30:00"
}
```

**Frontend code:**
```typescript
await userService.createInquiry({
  vehicle_id: 5,
  message: 'Is this available?',
  phone: '555-1234'
})
```

---

## Admin Endpoints

### 1. Get Dashboard Statistics

**What it does:** Show numbers for admin dashboard

**How to use:**
```
GET /api/v1/admin/dashboard/stats
```

**Requires:** Admin authorization header

**Response (Success - 200):**
```json
{
  "total_vehicles": 42,
  "total_users": 15,
  "total_inquiries": 8,
  "featured_vehicles": 5
}
```

**Frontend code:**
```typescript
const { data } = await adminService.getDashboardStats()
```

---

### 2. Get All Vehicles (Admin)

**What it does:** List all cars in system (no filters)

**How to use:**
```
GET /api/v1/admin/vehicles/all
```

**Requires:** Admin authorization header

**Response (Success - 200):**
```json
{
  "message": "All vehicles list for admin",
  "vehicles": [
    { "id": 1, "year": 2022, "make": "Toyota", ... },
    { "id": 2, "year": 2023, "make": "Honda", ... }
  ]
}
```

**Frontend code:**
```typescript
const { data } = await adminService.getAllVehicles()
```

---

### 3. Get All Inquiries (Admin)

**What it does:** Show all user questions

**How to use:**
```
GET /api/v1/admin/inquiries/all
```

**Requires:** Admin authorization header

**Response (Success - 200):**
```json
{
  "message": "All inquiries list",
  "inquiries": [
    {
      "id": 1,
      "user_id": 1,
      "vehicle_id": 5,
      "message": "Is this available?",
      "status": "pending"
    }
  ]
}
```

**Frontend code:**
```typescript
const { data } = await adminService.getAllInquiries()
```

---

### 4. Get All Users (Admin)

**What it does:** List all registered users

**How to use:**
```
GET /api/v1/admin/users/all
```

**Requires:** Admin authorization header

**Response (Success - 200):**
```json
{
  "message": "All users list",
  "users": [
    {
      "id": 1,
      "email": "john@example.com",
      "first_name": "John",
      "is_admin": false,
      "is_active": true
    }
  ]
}
```

**Frontend code:**
```typescript
const { data } = await adminService.getAllUsers()
```

---

### 5. Update Inquiry Status (Admin)

**What it does:** Mark inquiry as responded or closed

**How to use:**
```
PUT /api/v1/admin/inquiries/{inquiry_id}/status
```

**Parameters:**
```
{inquiry_id}    # ID of inquiry to update
```

**Send data:**
```json
{
  "status": "responded"
}
```

**Valid statuses:**
```
"pending"      # Still waiting
"responded"    # Admin replied
"closed"       # Completed
```

**Response (Success - 200):**
```json
{
  "message": "Inquiry 1 status updated to responded"
}
```

**Frontend code:**
```typescript
await adminService.updateInquiryStatus(1, 'responded')
```

---

## Common Response Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK - Success | GET request worked |
| 201 | Created - New item made | Vehicle created |
| 400 | Bad Request - Invalid data | Sent wrong data format |
| 401 | Unauthorized - Need login | Forgot token |
| 403 | Forbidden - Not allowed | User trying admin endpoint |
| 404 | Not Found - Doesn't exist | Car ID doesn't exist |
| 409 | Conflict - Already exists | Email already registered |
| 422 | Validation Failed - Bad format | Price is text instead of number |
| 500 | Server Error - Bug | Backend crashed |

---

## Authentication Header

For all protected endpoints, include:

```
Authorization: Bearer <your_token_here>
```

**Example:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWI...
```

**Frontend does this automatically:**
```typescript
// In api.ts, axios interceptor adds it
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

---

## Error Examples

### Wrong Email/Password on Login
```
Status: 401
{
  "detail": "Could not validate credentials"
}
```

### Missing Required Field
```
Status: 422
{
  "detail": [
    {
      "loc": ["body", "price"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

### Not Logged In
```
Status: 401
{
  "detail": "Not authenticated"
}
```

### Not Admin
```
Status: 403
{
  "detail": "Admin access required"
}
```

---

## Quick Reference

**Get cars:**
```
GET /api/v1/vehicles?make=Toyota&max_price=25000
```

**Login:**
```
POST /api/v1/auth/login
{email, password}
```

**Get favorites:**
```
GET /api/v1/users/favorites
Header: Authorization: Bearer {token}
```

**Add to favorites:**
```
POST /api/v1/users/favorites/5
Header: Authorization: Bearer {token}
```

**Create inquiry:**
```
POST /api/v1/users/inquiries
{vehicle_id, message, phone}
Header: Authorization: Bearer {token}
```

---

For code examples and how to use these in your application, see **BEGINNER_GUIDE.md**
