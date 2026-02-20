# Cars4everybody - File Structure Guide

**Understanding Every File and Folder**

## Complete Project Map

```
cars4everybody/                              # Root folder
│
├── README.md                               # Project overview
├── QUICK_START.md                          # 📌 START HERE - Setup instructions
├── BEGINNER_GUIDE.md                       # 📌 Detailed explanations
├── ARCHITECTURE.md                         # 📌 How it all works together
├── API_DOCUMENTATION.md                    # 📌 All endpoints explained
├── FILE_STRUCTURE.md                       # 📌 This file
├── .gitignore                              # Files to ignore in Git
├── setup.sh                                # Setup script for Mac/Linux
├── setup.bat                               # Setup script for Windows
│
├── 📁 backend/                             # Server code (Python)
│   │
│   ├── main.py                             # ⭐ START SERVER HERE
│   │   ├─ Creates FastAPI app
│   │   ├─ Configures CORS
│   │   └─ Includes all routes
│   │
│   ├── database.py                         # Database connection
│   │   ├─ SQLAlchemy engine setup
│   │   ├─ Session factory
│   │   └─ init_db() function
│   │
│   ├── requirements.txt                    # 📦 Python packages
│   │   ├─ fastapi
│   │   ├─ uvicorn
│   │   ├─ sqlalchemy
│   │   └─ (all dependencies)
│   │
│   ├── package.json                        # NPM metadata
│   │
│   ├── .env.example                        # Configuration template
│   │   ├─ DATABASE_URL
│   │   ├─ SECRET_KEY
│   │   ├─ ADMIN_EMAIL
│   │   └─ (all config variables)
│   │
│   ├── 📁 models/                          # Database models
│   │   ├── __init__.py                     # Exports all models
│   │   ├── database.py                     # 🔧 MODIFY FOR DB CHANGES
│   │   │   ├─ Vehicle (class)
│   │   │   ├─ User (class)
│   │   │   ├─ Favorite (class)
│   │   │   └─ Inquiry (class)
│   │   │
│   │   └─ Example:
│   │      class Vehicle(Base):
│   │          __tablename__ = "vehicles"
│   │          id = Column(Integer, primary_key=True)
│   │          year = Column(Integer)
│   │          ...
│   │
│   ├── 📁 routes/                          # API endpoints
│   │   ├── __init__.py                     # Empty
│   │   ├── vehicles.py                     # 🔧 MODIFY FOR VEHICLE LOGIC
│   │   │   ├─ @router.get("/")
│   │   │   ├─ @router.post("/")
│   │   │   ├─ @router.put("/{id}")
│   │   │   └─ @router.delete("/{id}")
│   │   │
│   │   ├── auth.py                         # 🔧 MODIFY FOR LOGIN LOGIC
│   │   │   ├─ register endpoint
│   │   │   ├─ login endpoint
│   │   │   ├─ logout endpoint
│   │   │   └─ refresh token endpoint
│   │   │
│   │   ├── users.py                        # User profile & favorites
│   │   │   ├─ get current user
│   │   │   ├─ update profile
│   │   │   ├─ get/add/remove favorites
│   │   │   └─ get/create inquiries
│   │   │
│   │   └── admin.py                        # Admin operations
│   │       ├─ dashboard stats
│   │       ├─ list all items
│   │       └─ update status
│   │
│   ├── 📁 schemas/                         # Data validation
│   │   ├── __init__.py                     # Exports all schemas
│   │   └── schemas.py                      # 🔧 MODIFY FOR VALIDATION
│   │       ├─ VehicleCreate (Pydantic)
│   │       ├─ VehicleUpdate (Pydantic)
│   │       ├─ UserCreate (Pydantic)
│   │       ├─ InquiryCreate (Pydantic)
│   │       └─ Token (Pydantic)
│   │
│   │       Example:
│   │       class VehicleCreate(BaseModel):
│   │           year: int
│   │           make: str
│   │           model: str
│   │           price: float
│   │
│   └── 📁 utils/                           # Helper functions
│       ├── __init__.py                     # Exports all utils
│       └── auth.py                         # Authentication helpers
│           ├─ hash_password()
│           ├─ verify_password()
│           ├─ create_access_token()
│           ├─ get_current_user()
│           └─ oauth2_scheme
│
├── 📁 frontend/                            # Client code (React)
│   │
│   ├── index.html                          # HTML template
│   │   ├─ <meta> tags
│   │   ├─ <title>Cars4everybody</title>
│   │   └─ <div id="root">
│   │
│   ├── package.json                        # 📦 JavaScript packages
│   │   ├─ react
│   │   ├─ react-router-dom
│   │   ├─ axios
│   │   ├─ tailwindcss
│   │   └─ zustand
│   │
│   ├── tsconfig.json                       # TypeScript configuration
│   │   ├─ target: ES2020
│   │   ├─ module: ESNext
│   │   └─ paths: "@/*"
│   │
│   ├── vite.config.ts                      # Build configuration
│   │   ├─ React plugin
│   │   ├─ Path aliases
│   │   ├─ Port 3000
│   │   └─ Proxy to backend
│   │
│   ├── tailwind.config.js                  # Styling configuration
│   │   ├─ content: src files
│   │   └─ theme: colors, sizes
│   │
│   ├── 📁 src/                             # Source code
│   │
│   ├── App.tsx                             # ⭐ Main app component
│   │   ├─ <Router>
│   │   ├─ <Layout>
│   │   ├─ <Routes>
│   │   └─ Renders based on URL
│   │
│   ├── main.tsx                            # Entry point
│   │   ├─ ReactDOM.createRoot()
│   │   └─ Renders App component
│   │
│   ├── index.css                           # Global styles
│   │   ├─ @tailwind base
│   │   ├─ @tailwind components
│   │   └─ @tailwind utilities
│   │
│   ├── 📁 components/                      # Reusable pieces
│   │   ├── Layout.tsx                      # 🔧 MODIFY FOR HEADER/FOOTER
│   │   │   ├─ Header component
│   │   │   │  └─ Navigation, logo
│   │   │   └─ Footer component
│   │   │      └─ Links, contact
│   │   │
│   │   ├── VehicleCard.tsx                 # 🔧 CAR DISPLAY CARD
│   │   │   ├─ Shows single car
│   │   │   ├─ Image
│   │   │   ├─ Details (year, make, etc.)
│   │   │   ├─ Price
│   │   │   ├─ Favorite button
│   │   │   └─ Details button
│   │   │
│   │   └── SearchFilters.tsx               # 🔧 SEARCH FORM
│   │       ├─ Make input
│   │       ├─ Model input
│   │       ├─ Price range
│   │       ├─ Year range
│   │       ├─ Condition select
│   │       └─ onChange callback
│   │
│   ├── 📁 pages/                           # Full screens
│   │   ├── HomePage.tsx                    # 🔧 MODIFY LANDING PAGE
│   │   │   ├─ Hero section
│   │   │   ├─ Featured vehicles
│   │   │   └─ "Why choose us" section
│   │   │
│   │   ├── InventoryPage.tsx               # 🔧 MODIFY CAR LISTING
│   │   │   ├─ SearchFilters component
│   │   │   ├─ Loads vehicles on mount
│   │   │   ├─ Grid of VehicleCard
│   │   │   └─ Handles favorites
│   │   │
│   │   ├── LoginPage.tsx                   # 🔧 LOGIN FORM
│   │   │   ├─ Email input
│   │   │   ├─ Password input
│   │   │   ├─ Login button
│   │   │   ├─ Error display
│   │   │   └─ Register link
│   │   │
│   │   ├── FavoritesPage.tsx               # 🔧 FAVORITES LIST
│   │   │   ├─ Loads user favorites
│   │   │   ├─ Shows VehicleCard for each
│   │   │   ├─ Remove from favorites
│   │   │   └─ Empty message
│   │   │
│   │   ├── ContactPage.tsx                 # 🔧 CONTACT FORM
│   │   │   ├─ Name, email, phone, message
│   │   │   ├─ Contact info display
│   │   │   ├─ Hours of operation
│   │   │   └─ Address
│   │   │
│   │   └── AdminDashboard.tsx              # 🔧 ADMIN FEATURES
│   │       ├─ Statistics cards
│   │       ├─ Feature list
│   │       └─ (can be expanded)
│   │
│   ├── 📁 services/                        # Talk to backend
│   │   └── api.ts                          # 🔧 MODIFY API CALLS
│   │       ├─ vehicleService
│   │       │  ├─ getVehicles()
│   │       │  ├─ getVehicleById()
│   │       │  ├─ createVehicle()
│   │       │  ├─ updateVehicle()
│   │       │  └─ deleteVehicle()
│   │       │
│   │       ├─ authService
│   │       │  ├─ register()
│   │       │  ├─ login()
│   │       │  ├─ logout()
│   │       │  └─ refreshToken()
│   │       │
│   │       ├─ userService
│   │       │  ├─ getCurrentUser()
│   │       │  ├─ updateProfile()
│   │       │  ├─ getFavorites()
│   │       │  ├─ addFavorite()
│   │       │  ├─ removeFavorite()
│   │       │  ├─ getInquiries()
│   │       │  └─ createInquiry()
│   │       │
│   │       └─ adminService
│   │          ├─ getDashboardStats()
│   │          ├─ getAllVehicles()
│   │          ├─ getAllInquiries()
│   │          ├─ getAllUsers()
│   │          └─ updateInquiryStatus()
│   │
│   ├── 📁 store/                           # Remember data
│   │   └── index.ts                        # 🔧 MODIFY FOR GLOBAL STATE
│   │       ├─ useAuthStore (Zustand)
│   │       │  ├─ user
│   │       │  ├─ token
│   │       │  ├─ isLoading
│   │       │  ├─ error
│   │       │  ├─ setUser()
│   │       │  ├─ login()
│   │       │  └─ logout()
│   │       │
│   │       └─ useVehicleStore (Zustand)
│   │          ├─ vehicles
│   │          ├─ favorites
│   │          ├─ setVehicles()
│   │          ├─ setFavorites()
│   │          ├─ addFavorite()
│   │          └─ removeFavorite()
│   │
│   ├── 📁 types/                           # Data shapes
│   │   └── index.ts                        # TypeScript types
│   │       ├─ Vehicle interface
│   │       ├─ User interface
│   │       ├─ Inquiry interface
│   │       ├─ Favorite interface
│   │       └─ LoginResponse interface
│   │
│   ├── 📁 hooks/                           # Reusable logic
│   │   └── useHooks.ts                     # Custom hooks
│   │       ├─ useLocalStorage() hook
│   │       └─ useAsync() hook
│   │
│   └── 📁 utils/                           # Helper functions
│       └── formatters.ts                   # 🔧 MODIFY FORMATTING
│           ├─ formatPrice()
│           ├─ formatMileage()
│           ├─ formatDate()
│           └─ getVehicleTitle()
│
└── 📁 .github/                             # GitHub config
    └── copilot-instructions.md             # Copilot guidelines
```

---

## What Each Folder Does

### `backend/`

**Purpose:** Server that stores data and handles business logic

**Key files to modify:**
- `models/database.py` - Add/change database fields
- `routes/vehicles.py` - Add/change car functionality
- `routes/auth.py` - Add/change login logic
- `schemas/schemas.py` - Add/change validation rules

**Do NOT modify:**
- `utils/auth.py` - Security critical
- `main.py` - Only if adding new routes

---

### `frontend/`

**Purpose:** Website UI that users see and interact with

**Key files to modify:**
- `src/pages/*.tsx` - Add new pages or modify existing ones
- `src/components/*.tsx` - Modify how things look
- `src/services/api.ts` - Modify API calls
- `src/store/index.ts` - Add new data to remember

**Do NOT modify:**
- `vite.config.ts` - Build configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Unless customizing colors

---

## Common Tasks & Where to Find Code

### "I want to add a new page"

1. Create file in `frontend/src/pages/NewPage.tsx`
2. Add route in `frontend/src/App.tsx`
3. Add navigation link in `frontend/src/components/Layout.tsx`

### "I want to add a new car field"

1. Add column in `backend/models/database.py`
2. Add field in `backend/schemas/schemas.py`
3. Update forms in `frontend/src/pages/`

### "I want to change styling"

1. Modify `className` in component files
2. Or modify `frontend/tailwind.config.js`
3. Or modify `frontend/src/index.css`

### "I want to add a new API endpoint"

1. Create route in `backend/routes/`
2. Create schema in `backend/schemas/schemas.py`
3. Add service in `frontend/src/services/api.ts`

### "I want to remember data globally"

1. Add to `frontend/src/store/index.ts`
2. Use in components with `const store = useAuthStore()`

### "I want to add error handling"

1. Wrap API calls in try/catch
2. Show errors in component with `useState`
3. Display error message in JSX

---

## File Dependencies

```
App.tsx
├─ Imports routes from pages/
├─ Imports Layout from components/
└─ Uses Router from react-router-dom

HomePage.tsx
├─ Imports vehicleService from services/
├─ Imports VehicleCard from components/
└─ Uses useState for state

VehicleCard.tsx
├─ Receives vehicle prop
├─ Uses formatters from utils/
└─ Can call onFavorite callback

InventoryPage.tsx
├─ Imports vehicleService
├─ Imports SearchFilters component
├─ Uses useVehicleStore from store
└─ Renders VehicleCard multiple times

api.ts
├─ Creates axios instance
├─ Defines all API services
└─ Adds Authorization header
```

---

## Database Files Relationship

```
database.py (Backend)
│
├─ Defines Vehicle table structure
├─ Defines User table structure
├─ Defines Favorite relationship
└─ Defines Inquiry relationship
    │
    ▼
models/database.py
│
├─ Class Vehicle(Base)
├─ Class User(Base)
├─ Class Favorite(Base)
└─ Class Inquiry(Base)
    │
    ▼
schemas/schemas.py
│
├─ VehicleCreate - Validate before saving
├─ UserCreate - Validate before saving
├─ InquiryCreate - Validate before saving
└─ Returns Vehicle - Validate before sending to frontend
    │
    ▼
routes/vehicles.py (or other route files)
│
├─ Receives VehicleCreate
├─ Creates Vehicle in database
└─ Returns Vehicle object
```

---

## Quick Navigation

| Task | File Location |
|------|---|
| Change homepage | `frontend/src/pages/HomePage.tsx` |
| Change car display | `frontend/src/components/VehicleCard.tsx` |
| Add search field | `frontend/src/components/SearchFilters.tsx` |
| Add page | Create in `frontend/src/pages/` + update `App.tsx` |
| Add database field | `backend/models/database.py` |
| Add validation | `backend/schemas/schemas.py` |
| Add backend logic | `backend/routes/` (vehicles, auth, users, admin) |
| Change styling | Use `className` in components, Tailwind classes |
| Add global state | `frontend/src/store/index.ts` |
| Add API service | Add to `frontend/src/services/api.ts` |
| Format data | Add to `frontend/src/utils/formatters.ts` |

---

## File Naming Conventions

**Backend:**
- Files: `lowercase_with_underscores.py`
- Classes: `PascalCase`
- Functions: `lowercase_with_underscores()`
- Variables: `lowercase_with_underscores`

**Frontend:**
- Files: `PascalCase.tsx` (components) or `camelCase.ts` (utilities)
- Components: `PascalCase`
- Functions: `camelCase()`
- Variables: `camelCase`

---

## Summary

**Backend folders:**
- `models/` - What data exists
- `routes/` - How to get/change data
- `schemas/` - Rules for data
- `utils/` - Helper functions

**Frontend folders:**
- `pages/` - Full screens
- `components/` - Reusable pieces
- `services/` - Talk to backend
- `store/` - Remember data
- `types/` - Data shapes
- `hooks/` - Reusable logic
- `utils/` - Helper functions

All organized to make the code easy to find and modify! 🎯
