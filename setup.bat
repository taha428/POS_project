@echo off
REM MERN POS Application - Quick Setup Script for Windows

echo.
echo ======================================
echo   MERN POS Application - Quick Setup
echo ======================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed: 
node --version

echo [OK] npm is installed: 
npm --version

echo.
echo [SETUP] Setting up Backend...
cd backend

if exist node_modules (
    echo [OK] Backend dependencies already installed
) else (
    echo [INSTALLING] Backend dependencies...
    call npm install
)

if not exist .env (
    echo [WARNING] .env file not found in backend folder
    echo Please create it with:
    echo.
    echo MONGODB_URI=mongodb://localhost:27017/mern-pos
    echo JWT_SECRET=your_secret_key_here
    echo PORT=5000
    echo.
)

echo.
echo [SETUP] Setting up Frontend...
cd ..\frontend

if exist node_modules (
    echo [OK] Frontend dependencies already installed
) else (
    echo [INSTALLING] Frontend dependencies...
    call npm install
)

if not exist .env (
    echo [WARNING] .env file not found in frontend folder
    echo Please create it with:
    echo.
    echo REACT_APP_API_URL=http://localhost:5000/api
    echo.
)

echo.
echo ======================================
echo   Setup Complete!
echo ======================================
echo.
echo Next Steps:
echo 1. Start MongoDB: mongod
echo 2. Terminal 1: cd backend ^&^& npm run dev
echo 3. Terminal 2: cd frontend ^&^& npm start
echo 4. Open: http://localhost:3000
echo.
echo For more info, check README.md or SETUP_GUIDE.md
echo.
pause
