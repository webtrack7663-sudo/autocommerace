# Cars4everybody - Automotive Inventory Platform

A modern full-stack automotive inventory management system built with React, FastAPI, and TypeScript.

## Project Structure

```
automallpa/
├── frontend/          # React TypeScript frontend
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── store/         # Zustand state management
│   │   ├── types/         # TypeScript types
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   └── App.tsx        # Main app component
│   └── package.json
│
└── backend/           # FastAPI backend
    ├── routes/        # API route handlers
    │   ├── vehicles.py
    │   ├── auth.py
    │   ├── users.py
    │   └── admin.py
    ├── models/        # SQLAlchemy models
    ├── schemas/       # Pydantic schemas
    ├── utils/         # Utility functions
    ├── main.py        # FastAPI app entry point
    └── requirements.txt
```

## Features

### Core Features
- **Vehicle Inventory Management** - Browse and search vehicles with advanced filters
- **User Authentication** - Secure registration and login system
- **Favorites** - Save favorite vehicles for later
- **Inquiries** - Send inquiries about specific vehicles
- **Admin Dashboard** - Manage inventory, users, and inquiries
- **Responsive Design** - Works on desktop, tablet, and mobile

### Frontend Features
- React 18 with TypeScript
- Tailwind CSS for styling
- Zustand for state management
- Axios for API communication
- React Router for navigation
- Search and filter functionality
- Vehicle favorites system

### Backend Features
- FastAPI for high-performance API
- SQLAlchemy ORM for database
- JWT authentication
- CORS support
- RESTful API design
- Admin endpoints

## Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file with configuration:
```
DATABASE_URL=sqlite:///./automall.db
SECRET_KEY=your-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

5. Run the FastAPI server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`
- Interactive API docs: `http://localhost:8000/docs`
- Alternative API docs: `http://localhost:8000/redoc`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Vehicles
- `GET /api/v1/vehicles` - List all vehicles with filters
- `GET /api/v1/vehicles/{id}` - Get vehicle details
- `POST /api/v1/vehicles` - Create vehicle (admin)
- `PUT /api/v1/vehicles/{id}` - Update vehicle (admin)
- `DELETE /api/v1/vehicles/{id}` - Delete vehicle (admin)
- `GET /api/v1/vehicles/featured/list` - Get featured vehicles

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user
- `POST /api/v1/auth/refresh-token` - Refresh access token

### Users
- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update profile
- `GET /api/v1/users/favorites` - Get favorite vehicles
- `POST /api/v1/users/favorites/{vehicle_id}` - Add favorite
- `DELETE /api/v1/users/favorites/{vehicle_id}` - Remove favorite
- `GET /api/v1/users/inquiries` - Get user inquiries
- `POST /api/v1/users/inquiries` - Create inquiry

### Admin
- `GET /api/v1/admin/dashboard/stats` - Dashboard statistics
- `GET /api/v1/admin/vehicles/all` - List all vehicles
- `GET /api/v1/admin/inquiries/all` - List all inquiries
- `GET /api/v1/admin/users/all` - List all users
- `PUT /api/v1/admin/inquiries/{id}/status` - Update inquiry status

## Advanced Features Included

1. **Advanced Search & Filters**
   - Filter by make, model, price range, year, condition
   - Real-time search results

2. **User Authentication**
   - JWT-based authentication
   - Secure password hashing with bcrypt
   - User session management

3. **Favorites System**
   - Save vehicles to favorites
   - View favorite listings
   - Persistent storage

4. **Admin Panel**
   - Dashboard with statistics
   - Manage inventory
   - Manage user inquiries
   - User management

5. **Responsive Design**
   - Mobile-first approach
   - Tailwind CSS utilities
   - Optimized for all screen sizes

## Database Schema

### Vehicles Table
- id, year, make, model, trim, vin, stock_number, price, mileage, condition
- body_type, color, transmission, engine, fuel_type, drivetrain
- description, features, image_urls, is_featured, is_available

### Users Table
- id, email, password_hash, first_name, last_name, phone
- is_admin, is_active, created_at, updated_at

### Favorites Table
- id, user_id, vehicle_id, created_at

### Inquiries Table
- id, user_id, vehicle_id, message, phone, email, status, created_at, updated_at

## Development

### Frontend Development
```bash
cd frontend
npm run dev       # Start dev server
npm run build     # Build for production
npm run lint      # Run ESLint
```

### Backend Development
```bash
cd backend
python main.py   # Run with auto-reload
```

## Deployment

### Frontend (Vercel, Netlify, etc.)
```bash
cd frontend
npm run build
```

### Backend (Heroku, AWS, Google Cloud, etc.)
```bash
pip install gunicorn
gunicorn main:app
```

## Security Notes

⚠️ **Important**: Before deploying to production:

1. Change `SECRET_KEY` in `.env`
2. Set `DATABASE_URL` to production database
3. Enable HTTPS
4. Configure CORS properly
5. Set up environment variables
6. Use strong passwords
7. Enable rate limiting
8. Implement CSRF protection

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is licensed under the MIT License.

## Domain Information

**Website**: www.Cars4everybody.com
**Email**: info@cars4everybody.com
**Platform**: Cars4everybody - Your trusted automotive marketplace

## Support

For support, email info@cars4everybody.com or open an issue in the repository.
