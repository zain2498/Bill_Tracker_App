#!/bin/bash
echo "========================================"
echo "Bill Tracker Frontend - Setup and Start"
echo "========================================"
echo ""

echo "Checking if .env file exists..."
if [ ! -f .env ]; then
    echo ".env file not found. Creating from example..."
    cp .env.example .env
fi

echo ""
echo "Checking if node_modules exists..."
if [ ! -d node_modules ]; then
    echo "Installing dependencies..."
    npm install
fi

echo ""
echo "Starting frontend development server..."
echo "Frontend will be available at http://localhost:5173"
echo ""
echo "MAKE SURE BACKEND IS RUNNING at http://localhost:8080"
echo ""

npm run dev
