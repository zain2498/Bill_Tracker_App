# Bill Tracker & Expense Manager - Backend Setup Guide

## Overview
This Spring Boot backend provides REST APIs for managing bills, expenses, and categories with PostgreSQL database persistence.

## Prerequisites

### Required Software
- **Java 17 or higher**
- **Maven 3.6+** (or use Maven Wrapper included)
- **PostgreSQL 12+**
- **Node.js 16+** (for frontend)

## Database Setup

### 1. Install PostgreSQL
Download and install PostgreSQL from [postgresql.org](https://www.postgresql.org/download/)

### 2. Create Database
```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE billtracker_db;

-- Create user (optional)
CREATE USER billtracker WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE billtracker_db TO billtracker;
```

## Backend Configuration

### 1. Environment Variables (Recommended)
Create a `.env` file in the backend directory or set system environment variables:

```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=billtracker_db
DB_USERNAME=postgres
DB_PASSWORD=your_password
SERVER_PORT=8080
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
SHOW_SQL=false
```

### 2. Application Configuration
The backend uses `application.yml` which reads from environment variables.

For development, you can also edit `application.yml` directly:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/billtracker_db
    username: postgres
    password: your_password
```

### 3. Profile-based Configuration

**Development Mode:**
```bash
# Uses application-dev.yml
# - Creates/drops tables automatically
# - Shows SQL queries
# - Debug logging
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

**Production Mode:**
```bash
# Uses application-prod.yml
# - Validates schema only
# - Minimal logging
# - No SQL output
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

## Running the Backend

### Option 1: Using Maven
```bash
cd backend

# Clean and install dependencies
mvn clean install

# Run the application
mvn spring-boot:run

# Run with specific profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Option 2: Using Maven Wrapper (No Maven installation required)
```bash
cd backend

# On Windows
mvnw.cmd clean install
mvnw.cmd spring-boot:run

# On Linux/Mac
./mvnw clean install
./mvnw spring-boot:run
```

### Option 3: Run JAR
```bash
cd backend
mvn clean package
java -jar target/bill-tracker-api-1.0.0.jar
```

### Option 4: With Environment Variables
```bash
DB_USERNAME=myuser DB_PASSWORD=mypass mvn spring-boot:run
```

## Verify Backend is Running

1. Check console output for:
```
Started BillTrackerApplication in X.XXX seconds
```

2. Test the API:
```bash
# Get all bills
curl http://localhost:8080/api/bills

# Get all expenses
curl http://localhost:8080/api/expenses

# Get categories
curl http://localhost:8080/api/categories
```

## API Endpoints

### Bills API
- `GET /api/bills` - Get all bills
- `GET /api/bills/{id}` - Get bill by ID
- `POST /api/bills` - Create new bill
- `PUT /api/bills/{id}` - Update bill
- `DELETE /api/bills/{id}` - Delete bill
- `GET /api/bills/category/{category}` - Get bills by category
- `GET /api/bills/overdue` - Get overdue bills
- `GET /api/bills/upcoming?days=7` - Get upcoming bills
- `GET /api/bills/date-range?startDate=2024-01-01&endDate=2024-12-31` - Get bills by date range

### Expenses API
- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/{id}` - Get expense by ID
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/{id}` - Update expense
- `DELETE /api/expenses/{id}` - Delete expense
- `GET /api/expenses/category/{category}` - Get expenses by category
- `GET /api/expenses/date-range?startDate=2024-01-01&endDate=2024-12-31` - Get expenses by date range

### Categories API
- `GET /api/categories` - Get all categories
- `GET /api/categories/type/{type}` - Get categories by type (BILL or EXPENSE)
- `GET /api/categories/{id}` - Get category by ID

## Sample API Requests

### Create a Bill
```bash
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Electricity Bill",
    "amount": 150.50,
    "dueDate": "2024-12-25",
    "category": "Utilities",
    "notes": "Monthly electricity payment"
  }'
```

### Create an Expense
```bash
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Grocery Shopping",
    "amount": 85.30,
    "date": "2024-12-15",
    "category": "Food",
    "notes": "Weekly groceries"
  }'
```

### Update a Bill
```bash
curl -X PUT http://localhost:8080/api/bills/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Electricity Bill - Updated",
    "amount": 165.00,
    "dueDate": "2024-12-25",
    "category": "Utilities",
    "notes": "Updated amount"
  }'
```

### Delete an Expense
```bash
curl -X DELETE http://localhost:8080/api/expenses/1
```

## Database Schema

### Bills Table
```sql
CREATE TABLE bills (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE NOT NULL,
    category VARCHAR(50) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP
);

CREATE INDEX idx_bill_due_date ON bills(due_date);
CREATE INDEX idx_bill_category ON bills(category);
```

### Expenses Table
```sql
CREATE TABLE expenses (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    date DATE NOT NULL,
    category VARCHAR(50) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP
);

CREATE INDEX idx_expense_date ON expenses(date);
CREATE INDEX idx_expense_category ON expenses(category);
```

### Categories Table
```sql
CREATE TABLE categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    type VARCHAR(20) NOT NULL
);
```

## Troubleshooting

### Database Connection Issues
1. Verify PostgreSQL is running:
   ```bash
   # Windows
   pg_ctl status
   
   # Linux/Mac
   sudo systemctl status postgresql
   ```

2. Check connection:
   ```bash
   psql -U postgres -d billtracker_db
   ```

3. Verify credentials in `application.yml`

### Port Already in Use
Change the server port in `application.yml`:
```yaml
server:
  port: 8081
```

### CORS Issues
Update allowed origins in `application.yml`:
```yaml
cors:
  allowed-origins: http://localhost:3000,http://localhost:5173,http://your-frontend-url
```

### Build Failures
```bash
# Clean Maven cache
mvn clean

# Force update dependencies
mvn clean install -U

# Skip tests if needed
mvn clean install -DskipTests
```

## Architecture

### Layered Architecture
```
Controller Layer (REST endpoints)
    ↓
Service Layer (Business logic)
    ↓
Repository Layer (Data access)
    ↓
Database (PostgreSQL)
```

### Package Structure
```
com.billtracker
├── BillTrackerApplication.java (Main application)
├── config/                     (Configuration classes)
│   ├── CorsConfig.java
│   └── DataInitializer.java
├── controller/                 (REST controllers)
│   ├── BillController.java
│   ├── ExpenseController.java
│   └── CategoryController.java
├── dto/                        (Data Transfer Objects)
│   ├── BillDTO.java
│   ├── ExpenseDTO.java
│   └── CategoryDTO.java
├── entity/                     (JPA entities)
│   ├── Bill.java
│   ├── Expense.java
│   └── Category.java
├── exception/                  (Exception handling)
│   ├── ResourceNotFoundException.java
│   ├── ErrorResponse.java
│   └── GlobalExceptionHandler.java
├── mapper/                     (Entity-DTO mappers)
│   ├── BillMapper.java
│   ├── ExpenseMapper.java
│   └── CategoryMapper.java
├── repository/                 (Data repositories)
│   ├── BillRepository.java
│   ├── ExpenseRepository.java
│   └── CategoryRepository.java
└── service/                    (Business logic)
    ├── BillService.java
    ├── ExpenseService.java
    └── CategoryService.java
```

## Default Categories

**Bill Categories:**
- Utilities
- Rent
- Insurance
- Internet
- Phone
- Subscription
- Other

**Expense Categories:**
- Food
- Transport
- Shopping
- Entertainment
- Healthcare
- Education
- Bills
- Rent
- Other

Categories are automatically initialized on first run.

## Security Notes

⚠️ **Important for Production:**

1. **Never commit passwords** - Use environment variables
2. **Enable SSL** for database connections
3. **Add authentication** - Consider Spring Security with JWT
4. **Rate limiting** - Implement API rate limiting
5. **Input validation** - Already implemented via `@Valid` annotations
6. **SQL injection protection** - JPA handles this automatically

## Next Steps

1. Start the backend server
2. Verify API endpoints are working
3. Configure and start the frontend
4. Test the full integration
5. Consider adding authentication for production use
