# Cars4everybody - Code Editing Guide

**How to Modify Code Without Breaking Things**

## Before You Start

### Golden Rules

1. **Always read the entire function** before modifying
2. **Make small changes** - change one thing at a time
3. **Test after each change** - see if it still works
4. **Make backups** - save working versions
5. **Read error messages** - they tell you what's wrong

---

## Frontend Code Editing

### How to Change Page Content

**Example: Modify Homepage Title**

**File:** `frontend/src/pages/HomePage.tsx`

**Find this:**
```typescript
<h1 className="text-4xl md:text-5xl font-bold mb-4">
  Find Your Perfect Vehicle
</h1>
```

**Change to:**
```typescript
<h1 className="text-4xl md:text-5xl font-bold mb-4">
  Find Your Dream Car Today
</h1>
```

**Test:** Save file → Browser refreshes → See new title

---

### How to Add a New Component

**Step 1: Create file**
```
frontend/src/components/MyNewComponent.tsx
```

**Step 2: Write component**
```typescript
import React from 'react';

export function MyNewComponent() {
  return (
    <div className="bg-white p-4 rounded-lg">
      <h2>My Component</h2>
      <p>Hello, world!</p>
    </div>
  );
}
```

**Step 3: Import in page**
```typescript
// In HomePage.tsx or other page
import { MyNewComponent } from '@/components/MyNewComponent';

// Use it
<MyNewComponent />
```

**Step 4: Test** - Does it show up? No errors?

---

### How to Change Styling (Colors, Spacing)

**What you see:**
```typescript
<button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
  Click Me
</button>
```

**Change colors:**
```typescript
// Change from blue to green
<button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
  Click Me
</button>
```

**Change spacing:**
```typescript
// p-4 means padding: 16px
// px-4 means padding left & right: 16px
// py-2 means padding top & bottom: 8px

// Make it bigger:
<button className="bg-green-600 text-white px-8 py-4 rounded hover:bg-green-700">
  Click Me
</button>
```

**Common Tailwind Classes:**
```
Text size:     text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl
Text color:    text-white, text-gray-600, text-blue-600
Background:    bg-white, bg-gray-100, bg-blue-600
Padding:       p-2, p-4, p-6, px-4, py-2
Margin:        m-2, m-4, mx-4, my-2
Rounded:       rounded, rounded-lg, rounded-full
Shadow:        shadow, shadow-lg, shadow-xl
Width:         w-full, w-1/2, w-96
```

---

### How to Add a New Page

**Step 1: Create page file**
```
frontend/src/pages/MyNewPage.tsx
```

**Step 2: Write page**
```typescript
import React from 'react';

export function MyNewPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">My New Page</h1>
      <p>Welcome to my new page!</p>
    </div>
  );
}
```

**Step 3: Add route in App.tsx**
```typescript
import { MyNewPage } from './pages/MyNewPage';

// Add to Routes:
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/my-new-page" element={<MyNewPage />} />
  {/* ... other routes */}
</Routes>
```

**Step 4: Add navigation link**
```typescript
// In Layout.tsx Header component
<Link to="/my-new-page" className="hover:text-blue-600">
  My New Page
</Link>
```

**Test:** Can you click link? Does page appear?

---

### How to Use State (Remember Data)

```typescript
import { useState } from 'react';

export function MyComponent() {
  // State = data this component remembers
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  const handleClick = () => {
    setCount(count + 1);  // Increase count
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);  // Remember what user typed
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Click Me</button>

      <input 
        value={name}
        onChange={handleInputChange}
        placeholder="Enter name"
      />
      <p>You entered: {name}</p>
    </div>
  );
}
```

**How it works:**
- `useState(0)` creates state with starting value `0`
- `count` is the current value
- `setCount()` updates it
- Component re-renders when state changes
- Value shows in UI immediately

---

### How to Call API from Component

```typescript
import { useState, useEffect } from 'react';
import { vehicleService } from '@/services/api';

export function MyComponent() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Run when component loads
  useEffect(() => {
    const fetchCars = async () => {
      try {
        // Call API
        const response = await vehicleService.getVehicles();
        
        // Save result
        setCars(response.data.message || []);
      } catch (error) {
        console.error('Failed to fetch:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);  // Empty array = run once on load

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {cars.map(car => (
        <div key={car.id}>
          <h3>{car.year} {car.make} {car.model}</h3>
          <p>Price: ${car.price}</p>
        </div>
      ))}
    </div>
  );
}
```

**How it works:**
1. Component loads
2. `useEffect` runs (fetch data)
3. Show "Loading..." while fetching
4. API returns data
5. `setCars()` saves it
6. Component re-renders
7. Shows car list

---

### How to Use Global Store

```typescript
import { useAuthStore } from '@/store';

export function MyComponent() {
  // Get data from global store
  const { user, token, login, logout } = useAuthStore();

  return (
    <div>
      {user ? (
        <>
          <p>Welcome, {user.email}</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <p>Not logged in</p>
      )}
    </div>
  );
}
```

**Store data is available in ANY component!**

---

## Backend Code Editing

### How to Add a New Database Field

**Step 1: Modify model**

File: `backend/models/database.py`

```python
class Vehicle(Base):
    __tablename__ = "vehicles"
    
    # Existing fields
    id = Column(Integer, primary_key=True)
    year = Column(Integer)
    make = Column(String)
    
    # ADD NEW FIELD HERE
    owner_name = Column(String, nullable=True)
```

**Step 2: Update schema**

File: `backend/schemas/schemas.py`

```python
class VehicleCreate(BaseModel):
    year: int
    make: str
    
    # ADD HERE
    owner_name: str | None = None

class Vehicle(VehicleBase):
    # Add response schema too
    id: int
    owner_name: str | None = None
```

**Step 3: Test**
- Restart backend
- Check API documentation (localhost:8000/docs)
- Test with Swagger UI

---

### How to Add a New API Endpoint

**File:** `backend/routes/vehicles.py`

```python
from fastapi import APIRouter
from schemas.schemas import VehicleCreate

router = APIRouter()

# NEW ENDPOINT
@router.post("/featured")
async def mark_as_featured(vehicle_id: int):
    """Mark a vehicle as featured"""
    
    # Add your code here
    # Example:
    # db.query(Vehicle).filter(Vehicle.id == vehicle_id).update(
    #   {"is_featured": True}
    # )
    # db.commit()
    
    return {"message": f"Vehicle {vehicle_id} marked as featured"}
```

**Test:**
1. Restart backend
2. Go to http://localhost:8000/docs
3. Find your endpoint
4. Click "Try it out"
5. Test it

---

### How to Change Database Query Logic

**Example: Filter cars by price**

File: `backend/routes/vehicles.py`

```python
@router.get("/")
async def list_vehicles(min_price: float = None, max_price: float = None):
    """List vehicles with price filter"""
    
    # Start with all vehicles
    query = db.query(Vehicle)
    
    # Add price filters if provided
    if min_price is not None:
        query = query.filter(Vehicle.price >= min_price)
    
    if max_price is not None:
        query = query.filter(Vehicle.price <= max_price)
    
    # Get results
    vehicles = query.limit(50).all()
    
    return vehicles
```

**How it works:**
1. Start empty query
2. Add filters one by one
3. Execute with `.all()` or `.first()`
4. Return results

---

### How to Add Authentication Check

```python
from fastapi import APIRouter, Depends
from utils.auth import get_current_user

router = APIRouter()

@router.post("/save-favorite")
async def save_favorite(
    vehicle_id: int,
    current_user = Depends(get_current_user)  # Check user is logged in
):
    """Save a favorite (must be logged in)"""
    
    # current_user has the user ID
    # Do something with current_user
    
    return {"message": "Favorite saved"}
```

---

### How to Add Error Handling

```python
from fastapi import HTTPException, status

@router.get("/vehicles/{vehicle_id}")
async def get_vehicle(vehicle_id: int):
    """Get vehicle or return error"""
    
    # Try to find vehicle
    vehicle = db.query(Vehicle).filter(Vehicle.id == vehicle_id).first()
    
    # If not found, return error
    if not vehicle:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Vehicle {vehicle_id} not found"
        )
    
    # If found, return it
    return vehicle
```

---

## Common Issues & Fixes

### Frontend Issue: Component Not Updating

**Problem:** You changed state but UI didn't update

**Solution:**
```typescript
// WRONG - doesn't trigger re-render
const arr = cars;
arr.push(newCar);
setCars(arr);

// RIGHT - creates new array
setCars([...cars, newCar]);

// WRONG
state.user.name = 'John';

// RIGHT
setState({ ...state, user: { ...state.user, name: 'John' } });
```

---

### Frontend Issue: "Cannot read property of undefined"

**Problem:** Accessing property that doesn't exist

**Solution:**
```typescript
// WRONG - crashes if car is undefined
<p>{car.make}</p>

// RIGHT - checks first
<p>{car?.make || 'Unknown'}</p>

// Or with optional chaining
<p>{car?.make}</p>
```

---

### Frontend Issue: Button Click Not Working

**Problem:** onClick not triggered

**Solution:**
```typescript
// WRONG
<button onClick={handleClick}>Click</button>

handleClick = () => {  // No! Use function
  // ...
}

// RIGHT
<button onClick={() => handleClick()}>Click</button>

handleClick = () => {
  // ...
}

// Or better
<button onClick={handleClick}>Click</button>

const handleClick = () => {
  // ...
}
```

---

### Backend Issue: "Can't insert NULL into column"

**Problem:** Required field missing

**Solution:**
```python
# WRONG - missing required field
new_vehicle = Vehicle(
    year=2024,
    make="Toyota"
    # missing model!
)

# RIGHT - include all required fields
new_vehicle = Vehicle(
    year=2024,
    make="Toyota",
    model="Camry"
)
```

---

### Backend Issue: Import Error

**Problem:** `ModuleNotFoundError: No module named 'xyz'`

**Solution:**
```bash
# Make sure virtual environment is activated
# Windows:
venv\Scripts\activate

# Mac/Linux:
source venv/bin/activate

# Reinstall packages
pip install -r requirements.txt
```

---

## Testing Your Changes

### Frontend Testing

```typescript
// Simple test
export function MyComponent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Test:
// 1. Click button
// 2. Count should increase
// 3. No errors in console
```

### Backend Testing

**Using Swagger UI:**
1. Go to http://localhost:8000/docs
2. Find your endpoint
3. Click "Try it out"
4. Fill in parameters
5. Click "Execute"
6. Check response

**Using cURL:**
```bash
curl http://localhost:8000/api/v1/vehicles
```

**Using Python:**
```python
import requests

response = requests.get('http://localhost:8000/api/v1/vehicles')
print(response.json())
```

---

## Best Practices

### Do This ✅

```typescript
// 1. Use descriptive names
const handleVehicleClick = () => {}  // Clear what it does

// 2. Add comments for complex logic
// Filter cars by price range
const filtered = cars.filter(car => 
  car.price >= minPrice && car.price <= maxPrice
);

// 3. Handle errors
try {
  await vehicleService.getVehicles();
} catch (error) {
  console.error('Failed:', error);
}

// 4. Use TypeScript types
interface Vehicle {
  id: number;
  make: string;
}

const car: Vehicle = {
  id: 1,
  make: 'Toyota'
};
```

---

### Don't Do This ❌

```typescript
// 1. Don't use vague names
const handleClick = () => {}  // What does it do?

// 2. Don't modify state directly
state.cars[0].price = 20000;  // Use setState!

// 3. Don't ignore errors
const data = await api.getVehicles();  // What if it fails?

// 4. Don't use `any` type
const car: any = data;  // Defeats purpose of TypeScript
```

---

## Making Changes Safely

### Method 1: Version Control

```bash
# Save current version
git add .
git commit -m "Before making changes"

# Make changes
# Test...

# If it breaks, go back
git revert HEAD
```

### Method 2: File Backup

```bash
# Copy file before editing
cp file.tsx file.tsx.backup

# Edit file.tsx
# If it breaks, restore from backup
cp file.tsx.backup file.tsx
```

### Method 3: Small Changes

- Change one thing at a time
- Test after each change
- Write down what you changed
- Revert if it breaks

---

## Debugging Tips

### Frontend Debugging

**Use console.log():**
```typescript
const result = vehicleService.getVehicles();
console.log('Result:', result);  // See what data looks like
```

**Use browser DevTools:**
- Press F12
- Go to Console tab
- See error messages
- See your console.log outputs

**Use React DevTools Extension:**
- Install from Chrome Web Store
- See component state
- See props values

### Backend Debugging

**Use print():**
```python
print(f"Vehicle: {vehicle}")  # See data
print(f"Type: {type(vehicle)}")
```

**Check logs:**
- Terminal shows all logs
- Error messages tell you what's wrong

**Use debugger:**
```python
import pdb; pdb.set_trace()  # Pause execution
# Then use: p variable (print variable)
# n (next line), c (continue)
```

---

## Summary

**Before editing:**
- Read the code carefully
- Understand what it does

**When editing:**
- Change one thing at a time
- Save before changes
- Test after changes

**If it breaks:**
- Read error message
- Use console.log / print
- Check DevTools
- Restore from backup

**Good practices:**
- Use descriptive names
- Add comments
- Handle errors
- Use TypeScript types

Happy coding! 🎉
