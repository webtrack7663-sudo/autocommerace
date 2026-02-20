# Cars4everybody - Quick Start Guide

**For Complete Beginners - Follow These Steps Exactly!**

## Before You Start ⚠️

You must have these installed first:

1. **Python 3.8+** - https://www.python.org/downloads/
2. **Node.js** - https://nodejs.org/
3. **VS Code** (optional) - https://code.visualstudio.com/

## Step-by-Step Setup

### 1. Open Terminal/PowerShell

**Windows:**
- Press `Windows Key + R`
- Type `powershell`
- Press Enter

**Mac:**
- Press `Cmd + Space`
- Type `terminal`
- Press Enter

**Linux:**
- Press `Ctrl + Alt + T`

### 2. Go to Project Folder

```bash
cd "C:\Users\VS\Documents\latest projects\automallpa"
```

(If your username is different, replace "VS" with your username)

### 3. Setup Backend (Server)

```bash
# Go to backend folder
cd backend

# Create a virtual environment
python -m venv venv

# Activate it (Windows)
venv\Scripts\activate

# If on Mac/Linux, use this instead:
source venv/bin/activate

# You should see (venv) at the start of each line now
```

**If you see an error:**
- Make sure Python is installed: `python --version`
- Make sure you're in the backend folder

### 4. Install Backend Packages

```bash
# Make sure (venv) shows in terminal
pip install -r requirements.txt

# This will take 2-5 minutes
# Wait for it to complete
```

**What you should see:**
```
Successfully installed fastapi-0.104.1 uvicorn-0.24.0 sqlalchemy-2.0.23 ...
```

### 5. Create Backend Configuration

```bash
# Create .env file
copy .env.example .env

# On Mac/Linux:
cp .env.example .env

# Open .env file and check settings
# Default settings are fine for development
```

### 6. Start Backend Server

```bash
# Make sure you're in backend folder with (venv) active
python main.py

# You should see:
# INFO:     Uvicorn running on http://127.0.0.1:8000
# INFO:     Application startup complete
```

**Keep this terminal open!**

### 7. Open New Terminal for Frontend

Open a NEW terminal/PowerShell window (don't close the first one!)

```bash
# Go to frontend folder
cd "C:\Users\VS\Documents\latest projects\automallpa\frontend"

# Install packages
npm install

# This takes 2-5 minutes
# Wait for "added X packages" message
```

### 8. Start Frontend Server

```bash
# Make sure you're in frontend folder
npm run dev

# You should see:
# > automallpa-frontend@1.0.0 dev
# VITE v5.0.0  ready in XXX ms
#
# ➜  Local:   http://localhost:3000/
```

**Keep this terminal open too!**

### 9. Open in Browser

Click here: http://localhost:3000/

Or paste in your browser's address bar.

---

## What You Should See

### Homepage
- Title: "Find Your Perfect Vehicle"
- Button: "Browse Inventory"
- Featured vehicles section
- Footer with contact info

### Test the Features

1. **Browse Inventory**
   - Click "Inventory" in navigation
   - See cars listed
   - Try search filters

2. **Try Favorites**
   - Click heart icon on a car
   - Click "Favorites" to see saved cars

3. **Login (Test)**
   - Click "Login"
   - Use test email: `test@example.com`
   - Password: `password123`

4. **Contact**
   - Click "Contact"
   - Fill form
   - Click "Send Message"

---

## Stopping the Servers

**When you're done:**

1. In backend terminal: Press `Ctrl + C`
2. In frontend terminal: Press `Ctrl + C`
3. Close terminals

**Next time you start:**
- Just run the python and npm commands again
- You don't need to reinstall packages

---

## File Locations Quick Reference

**Backend files to edit:**
- Cars: `backend/routes/vehicles.py`
- Login: `backend/routes/auth.py`
- Database: `backend/models/database.py`

**Frontend files to edit:**
- Homepage: `frontend/src/pages/HomePage.tsx`
- Inventory: `frontend/src/pages/InventoryPage.tsx`
- Styles: Use `className` in components

---

## Common Quick Fixes

### "venv is not activated"
```bash
# Windows:
venv\Scripts\activate

# Mac/Linux:
source venv/bin/activate
```

### "Port 3000 already in use"
```bash
# Kill port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>
```

### "Module not found"
```bash
# Frontend:
cd frontend
npm install

# Backend:
pip install -r requirements.txt
```

### "Can't connect frontend to backend"
1. Check backend is running (http://localhost:8000 in browser)
2. Check port 8000 is not blocked
3. Restart both servers

---

## Next Steps

1. Read **BEGINNER_GUIDE.md** for detailed explanations
2. Read **ARCHITECTURE.md** for how pieces fit together
3. Read **API_DOCUMENTATION.md** to understand endpoints
4. Start modifying code!

---

## Need Help?

**Check the error message** - They usually tell you what's wrong

**Search online** - Most errors have solutions online

**Read comments in code** - There are helpful notes

**Ask in the guide** - Look in BEGINNER_GUIDE.md

---

Good luck! 🚗 Happy coding!
