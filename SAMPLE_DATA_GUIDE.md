# Sample Data & Database Guide

## Overview

Your Cars4everybody application now includes 10 sample vehicles in the database. These vehicles are automatically loaded when the backend starts up.

## Sample Vehicles Included

The database includes these 10 vehicles:

| Year | Make | Model | Price | Condition | Mileage |
|------|------|-------|-------|-----------|---------|
| 2023 | Toyota | Camry LE | $28,500 | Excellent | 15,000 |
| 2022 | Honda | Civic EX | $24,900 | Excellent | 22,000 |
| 2023 | Ford | F-150 XLT | $42,000 | Excellent | 12,000 |
| 2021 | Chevrolet | Malibu LT | $22,500 | Good | 35,000 |
| 2022 | Hyundai | Elantra SE | $20,500 | Excellent | 28,000 |
| 2023 | Mazda | CX-5 Preferred | $32,000 | Excellent | 18,000 |
| 2020 | Nissan | Altima SV | $18,900 | Good | 42,000 |
| 2022 | Kia | Sportage EX | $28,500 | Excellent | 24,000 |
| 2023 | Subaru | Outback Premium | $35,500 | Excellent | 16,000 |
| 2021 | Volkswagen | Jetta S | $19,500 | Good | 38,000 |

## Vehicle Data Structure

Each vehicle has the following fields:

```javascript
{
  id: 1,                    // Auto-generated ID
  year: 2023,              // Model year
  make: "Toyota",          // Manufacturer
  model: "Camry",          // Model name
  trim: "LE",              // Trim level
  price: 28500,            // Price in dollars
  mileage: 15000,          // Odometer reading
  condition: "Excellent",  // Condition status
  exterior_color: "Silver",  // Exterior color
  interior_color: "Black",   // Interior color
  transmission: "Automatic", // Transmission type
  engine: "2.5L 4-Cylinder",// Engine specs
  fuel_type: "Gasoline",   // Fuel type
  mpg_city: 28,            // City MPG
  mpg_highway: 39,         // Highway MPG
  vin: "4T1BF1AK5CU123456",// VIN number
  stock_number: "2023CAM001", // Stock number
  description: "...",      // Vehicle description
  features: "...",         // Comma-separated features
  image_url: "...",        // Image URL
  is_featured: true,       // Featured status
  date_added: "2026-01-25" // Date added
}
```

## Accessing Data

### Frontend - Display Vehicles

**Home Page** - Shows featured vehicles (6 featured):
```typescript
// Featured vehicles are fetched here
http://localhost:3001  // Home page with featured cars
```

**Inventory Page** - Shows all vehicles with filters:
```typescript
// All vehicles displayed with search/filter options
http://localhost:3001/inventory
```

### Backend - API Endpoints

**Get All Vehicles:**
```bash
GET http://localhost:8000/api/v1/vehicles
```

**Get Featured Vehicles Only:**
```bash
GET http://localhost:8000/api/v1/vehicles/featured
```

**Get Single Vehicle:**
```bash
GET http://localhost:8000/api/v1/vehicles/{id}
```

**Get Swagger Documentation:**
```
http://localhost:8000/docs
```

## Adding More Vehicles

### Method 1: Add via Seed File (Recommended)

1. Open `backend/seed_data.py`
2. Add new vehicle to `SAMPLE_VEHICLES` list:

```python
{
    "year": 2023,
    "make": "BMW",
    "model": "3 Series",
    "trim": "330i",
    "price": 45000,
    "mileage": 8000,
    "condition": "Excellent",
    "exterior_color": "Black",
    "interior_color": "Tan",
    "transmission": "Automatic",
    "engine": "2.0L 4-Cylinder Turbo",
    "fuel_type": "Gasoline",
    "mpg_city": 25,
    "mpg_highway": 36,
    "vin": "WBABA7C51NCE12345",
    "stock_number": "2023BMW001",
    "description": "Luxury BMW with premium features",
    "features": "Leather Seats, Sunroof, Nav System",
    "image_url": "https://via.placeholder.com/500x400?text=BMW",
    "is_featured": False,
    "date_added": datetime.now()
}
```

3. Delete the database file: `backend/cars4everybody.db`
4. Restart backend - it will recreate database with all vehicles

### Method 2: Add via API

Make a POST request to create a vehicle:

```bash
curl -X POST http://localhost:8000/api/v1/vehicles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "year": 2023,
    "make": "Audi",
    "model": "A4",
    "trim": "Premium",
    "price": 42000,
    "mileage": 10000,
    "condition": "Excellent",
    "exterior_color": "White",
    "interior_color": "Black",
    "transmission": "Automatic",
    "engine": "2.0L 4-Cylinder Turbo",
    "fuel_type": "Gasoline",
    "mpg_city": 26,
    "mpg_highway": 34,
    "vin": "WAUFFAFL2G1234567",
    "stock_number": "2023AUD001",
    "description": "Premium Audi A4 with all features",
    "features": "Leather, Navigation, Sunroof",
    "image_url": "https://via.placeholder.com/500x400?text=Audi",
    "is_featured": false
  }'
```

### Method 3: Add via Admin Dashboard

1. Visit `http://localhost:3001/admin`
2. Use the admin panel to add vehicles (when implemented)

## Modifying Sample Data

### Update Vehicle Fields

Edit `backend/seed_data.py` and change any vehicle property:

```python
# Change the featured Toyota's price
{
    "year": 2023,
    "make": "Toyota",
    "model": "Camry",
    "trim": "LE",
    "price": 26500,  # Changed from 28500
    # ... rest of fields
}
```

Then restart the backend.

### Delete Sample Data

Remove a vehicle from `SAMPLE_VEHICLES` list and restart backend.

### Clear Database Completely

```bash
# Stop the backend
# Delete the database file
del backend\cars4everybody.db

# Restart backend - it will create empty database
```

## Featured Vehicles

6 vehicles are marked as featured (appear on homepage):

1. 2023 Toyota Camry
2. 2022 Honda Civic
3. 2023 Ford F-150
4. 2023 Mazda CX-5
5. 2022 Kia Sportage

To change featured vehicles:

```python
# In seed_data.py, set is_featured to True or False
"is_featured": True,  # or False
```

## Database File Location

- **Location:** `backend/cars4everybody.db`
- **Type:** SQLite database
- **Auto-created:** On first backend startup
- **Seeded automatically:** With 10 sample vehicles

## Customizing Vehicle Images

Currently using placeholder images. To use real images:

1. **Option 1: Use Image URLs**
   - Change `image_url` to point to real images
   - Can use any public URL

2. **Option 2: Host Images Locally**
   - Create `backend/static/images/` folder
   - Add images there
   - Update URLs to `/static/images/filename.jpg`

3. **Option 3: Upload Images**
   - Implement image upload endpoint
   - Store images in `backend/uploads/`
   - Save file path in database

## API Response Example

When you call `GET /api/v1/vehicles/featured`, you get:

```json
{
  "message": [
    {
      "id": 1,
      "year": 2023,
      "make": "Toyota",
      "model": "Camry",
      "trim": "LE",
      "price": 28500,
      "mileage": 15000,
      "condition": "Excellent",
      "exterior_color": "Silver",
      "interior_color": "Black",
      "transmission": "Automatic",
      "engine": "2.5L 4-Cylinder",
      "fuel_type": "Gasoline",
      "mpg_city": 28,
      "mpg_highway": 39,
      "vin": "4T1BF1AK5CU123456",
      "stock_number": "2023CAM001",
      "description": "Low mileage Camry with excellent condition...",
      "features": "Bluetooth, Backup Camera, Lane Departure...",
      "image_url": "https://via.placeholder.com/500x400?text=2023+Toyota+Camry",
      "is_featured": true,
      "date_added": "2026-01-25T12:00:00"
    },
    // ... more vehicles
  ]
}
```

## Database Tables

### vehicles table
- Stores all vehicle information
- Auto-increments ID
- Relationships: One-to-many with favorites and inquiries

### users table
- Stores user account info
- Relationships: One-to-many with favorites and inquiries

### favorites table
- Stores user favorite vehicles
- Relationships: Many-to-one with vehicles and users

### inquiries table
- Stores user inquiries about vehicles
- Relationships: Many-to-one with vehicles and users

## Connecting to Real Data

When ready to migrate from sample data:

1. **Export Current Data:**
   ```bash
   # SQLite export
   sqlite3 backend/cars4everybody.db ".dump" > backup.sql
   ```

2. **Import Real Inventory:**
   - Update seed_data.py with real vehicle data
   - Or build import script from CSV/Excel

3. **Switch Database:**
   - Change to PostgreSQL in production
   - Update `DATABASE_URL` in `database.py`

## Troubleshooting

**Q: Vehicles not showing in frontend?**
- Check backend is running: http://localhost:8000/api/v1/vehicles
- Check browser console for errors
- Verify API base URL in `frontend/src/services/api.ts`

**Q: Database not seeding on startup?**
- Check backend console for errors
- Delete `cars4everybody.db` and restart
- Verify `seed_data.py` has no syntax errors

**Q: Can't update vehicles?**
- Need to be logged in as admin for some operations
- Check authorization token in requests
- Verify user role in database

**Q: Images not loading?**
- Check image URLs are valid
- Placeholder URLs work without authentication
- For custom images, ensure file paths are correct

## Next Steps

1. ✓ View sample data at http://localhost:3001
2. Customize vehicle data in `seed_data.py`
3. Add real vehicle images
4. Implement search and filtering
5. Connect to real inventory database
6. Deploy to production

---

**Sample data is ready to use!** Start adding your real inventory whenever you're ready.
