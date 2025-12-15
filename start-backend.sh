#!/bin/bash
echo "========================================"
echo "Bill Tracker Backend - Setup and Start"
echo "========================================"
echo ""

cd backend

echo "Checking if .env file exists..."
if [ ! -f .env ]; then
    echo ".env file not found. Creating from example..."
    cp .env.example .env
    echo ""
    echo "IMPORTANT: Please edit backend/.env with your database credentials!"
    echo "Press Enter after updating .env file..."
    read
fi

echo ""
echo "Starting Spring Boot backend..."
echo "Backend will be available at http://localhost:8080"
echo ""

./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
