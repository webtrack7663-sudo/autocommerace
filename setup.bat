@echo off
REM Cars4everybody - Setup Script for Windows

echo 🚗 Cars4everybody Setup Script
echo =============================

REM Backend setup
echo.
echo Setting up FastAPI Backend...
cd backend

REM Create virtual environment
python -m venv venv

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
pip install -r requirements.txt

REM Copy .env file if it doesn't exist
if not exist .env (
    copy .env.example .env
    echo ✓ Created .env file. Please update with your settings.
)

cd ..

REM Frontend setup
echo.
echo Setting up React Frontend...
cd frontend

REM Install dependencies
call npm install

cd ..

echo.
echo ✅ Setup complete!
echo.
echo To start development:
echo   Backend:  cd backend ^&^& python main.py
echo   Frontend: cd frontend ^&^& npm run dev
pause
