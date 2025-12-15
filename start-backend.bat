@echo off
echo ========================================
echo Bill Tracker Backend - Setup and Start
echo ========================================
echo.

cd backend

echo Checking if .env file exists...
if not exist .env (
    echo .env file not found. Creating from example...
    copy .env.example .env
    echo.
    echo IMPORTANT: Please edit backend\.env with your database credentials!
    echo Press any key after updating .env file...
    pause > nul
)

echo.
echo Starting Spring Boot backend...
echo Backend will be available at http://localhost:8080
echo.

call mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev

pause
