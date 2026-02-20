@echo off
REM Start both backend and frontend servers

echo ========================================
echo Starting Cars4everybody Servers
echo ========================================
echo.

REM Start backend in a new window
start "Backend Server" cmd /k "cd /d %~dp0backend && call venv\Scripts\activate.bat && python main.py"

REM Wait a bit for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend in a new window
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Both servers are starting in separate windows...
echo.
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window (servers will continue running)
pause >nul


