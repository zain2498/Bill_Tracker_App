@echo off
echo ========================================
echo Bill Tracker Frontend - Setup and Start
echo ========================================
echo.

echo Checking if .env file exists...
if not exist .env (
    echo .env file not found. Creating from example...
    copy .env.example .env
)

echo.
echo Checking if node_modules exists...
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

echo.
echo Starting frontend development server...
echo Frontend will be available at http://localhost:5173
echo.
echo MAKE SURE BACKEND IS RUNNING at http://localhost:8080
echo.

call npm run dev

pause
