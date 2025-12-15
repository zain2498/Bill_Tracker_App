# Bill Tracker & Expense Manager - Complete Setup Guide

## 🎯 Project Overview

A full-stack application for tracking bills and expenses with:
- **Frontend:** React with Vite, Tailwind CSS
- **Backend:** Spring Boot 3.2, REST API
- **Database:** PostgreSQL
- **Architecture:** Layered (Controller → Service → Repository)

## 🚀 Quick Start

### Prerequisites
1. **Java 17+** - [Download](https://adoptium.net/)
2. **PostgreSQL 12+** - [Download](https://www.postgresql.org/download/)
3. **Node.js 16+** - [Download](https://nodejs.org/)
4. **Maven 3.6+** (or use included Maven Wrapper)

### 1. Database Setup

```sql
-- Create database
CREATE DATABASE billtracker_db;

-- Verify connection
\c billtracker_db
```

### 2. Backend Setup

```bash
cd backend

# Copy and configure environment
cp .env.example .env
# Edit .env with your database credentials

# Run the backend
mvn spring-boot:run
```

Backend will start at: **http://localhost:8080**

Verify: `curl http://localhost:8080/api/bills`

### 3. Frontend Setup

```bash
# In project root
npm install

# Copy environment config
cp .env.example .env

# Start development server
npm run dev
```

Frontend will start at: **http://localhost:5173**

## 📁 Project Structure

```
Bill Tracker App/
├── backend/                          # Spring Boot Backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/billtracker/
│   │       │   ├── BillTrackerApplication.java
│   │       │   ├── config/           # CORS, Data initialization
│   │       │   ├── controller/       # REST endpoints
│   │       │   ├── dto/              # Data Transfer Objects
│   │       │   ├── entity/           # JPA entities
│   │       │   ├── exception/        # Error handling
│   │       │   ├── mapper/           # Entity-DTO mapping
│   │       │   ├── repository/       # Data access layer
│   │       │   └── service/          # Business logic
│   │       └── resources/
│   │           ├── application.yml
│   │           ├── application-dev.yml
│   │           └── application-prod.yml
│   ├── pom.xml
│   ├── README.md
│   └── .env.example
│
├── src/                              # React Frontend
│   ├── components/                   # UI components
│   ├── context/                      # React Context (state)
│   ├── hooks/                        # Custom hooks
│   ├── pages/                        # Page components
│   ├── services/
│   │   └── apiService.js            # ⭐ API integration layer
│   ├── utils/                        # Helper functions
│   ├── App.jsx
│   └── index.jsx
│
├── public/                           # Static assets
├── API_DOCUMENTATION.md             # Complete API reference
├── INTEGRATION_GUIDE.md             # Frontend integration guide
├── README.md                        # This file
└── package.json
```

## 🔧 Configuration

### Backend Configuration

**Environment Variables (`.env`):**
```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=billtracker_db
DB_USERNAME=postgres
DB_PASSWORD=your_password
SERVER_PORT=8080
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

**Profiles:**
- `dev` - Development mode (auto-create tables, show SQL)
- `prod` - Production mode (validate schema, minimal logging)

**Run with profile:**
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Frontend Configuration

**Environment Variables (`.env`):**
```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

## 📚 API Endpoints

### Bills
- `GET /api/bills` - Get all bills
- `POST /api/bills` - Create bill
- `PUT /api/bills/{id}` - Update bill
- `DELETE /api/bills/{id}` - Delete bill
- `GET /api/bills/overdue` - Get overdue bills
- `GET /api/bills/upcoming?days=7` - Get upcoming bills

### Expenses
- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create expense
- `PUT /api/expenses/{id}` - Update expense
- `DELETE /api/expenses/{id}` - Delete expense
- `GET /api/expenses/category/{category}` - Get by category

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/type/{type}` - Get by type (BILL/EXPENSE)

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete reference with examples.

## 🗄️ Database Schema

### Bills Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGSERIAL | Primary key |
| title | VARCHAR(255) | Bill title |
| amount | DECIMAL(10,2) | Bill amount |
| due_date | DATE | Due date |
| category | VARCHAR(50) | Category name |
| notes | TEXT | Optional notes |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Update timestamp |

**Indexes:** `due_date`, `category`

### Expenses Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGSERIAL | Primary key |
| title | VARCHAR(255) | Expense title |
| amount | DECIMAL(10,2) | Expense amount |
| date | DATE | Expense date |
| category | VARCHAR(50) | Category name |
| notes | TEXT | Optional notes |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Update timestamp |

**Indexes:** `date`, `category`

### Categories Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGSERIAL | Primary key |
| name | VARCHAR(50) | Category name (unique) |
| type | VARCHAR(20) | BILL or EXPENSE |

## 🧪 Testing

### Test Backend API

```bash
# Get all bills
curl http://localhost:8080/api/bills

# Create a bill
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Bill",
    "amount": 100.00,
    "dueDate": "2024-12-31",
    "category": "Utilities",
    "notes": "Test"
  }'

# Get categories
curl http://localhost:8080/api/categories
```

### Test Frontend Integration

1. Open browser console
2. Check for API calls in Network tab
3. Create/update/delete bills and expenses
4. Verify data persists after page refresh

## 🔍 Troubleshooting

### Backend Issues

**Port already in use:**
```yaml
# Change in application.yml
server:
  port: 8081
```

**Database connection failed:**
```bash
# Check PostgreSQL is running
psql -U postgres -d billtracker_db

# Verify credentials in .env file
```

**CORS errors:**
```yaml
# Update application.yml
cors:
  allowed-origins: http://localhost:3000,http://localhost:5173,http://your-url
```

### Frontend Issues

**API connection failed:**
- Verify backend is running: `curl http://localhost:8080/api/bills`
- Check `.env` has correct `VITE_API_BASE_URL`
- Clear browser cache and reload

**Data not persisting:**
- Check browser Network tab for failed API calls
- Verify backend logs for errors
- Test API endpoints directly with curl

## 📦 Building for Production

### Backend

```bash
cd backend
mvn clean package -DskipTests
java -jar target/bill-tracker-api-1.0.0.jar --spring.profiles.active=prod
```

### Frontend

```bash
# Update .env.production with production API URL
VITE_API_BASE_URL=https://your-api.com/api

# Build
npm run build

# Deploy dist/ folder to your hosting service
```

## 🔒 Security Considerations

⚠️ **For Production:**

1. ✅ **Use environment variables** - Never commit passwords
2. ✅ **Enable SSL/TLS** - Use HTTPS for API
3. ✅ **Add authentication** - Implement JWT or OAuth
4. ✅ **Rate limiting** - Prevent API abuse
5. ✅ **Database backups** - Regular automated backups
6. ✅ **Input validation** - Already implemented
7. ✅ **SQL injection protection** - Handled by JPA

## 🎨 Features

### ✅ Bills Management
- Create, read, update, delete bills
- Track due dates
- Categorize bills
- Mark overdue bills
- View upcoming bills

### ✅ Expenses Tracking
- Record daily expenses
- Categorize expenses
- Filter by date range
- Category-wise breakdown

### ✅ Dashboard
- Total bills and expenses summary
- Overdue bills alerts
- Upcoming bills preview
- Category-wise expense charts
- Monthly/yearly summaries

### ✅ Settings
- Notification preferences
- Theme (light/dark mode)
- Currency settings
- Reminder days configuration

### ✅ Additional Features
- Responsive design (mobile-friendly)
- Dark mode support
- Browser notifications
- Data persistence in database
- Real-time updates

## 📖 Documentation

- **[Backend README](backend/README.md)** - Detailed backend setup and architecture
- **[API Documentation](API_DOCUMENTATION.md)** - Complete API reference with examples
- **[Integration Guide](INTEGRATION_GUIDE.md)** - Frontend-backend integration details

## 🛠️ Technology Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Context API

### Backend
- Spring Boot 3.2
- Spring Data JPA
- Hibernate
- PostgreSQL
- Lombok
- Maven

### Architecture
- RESTful API
- Layered architecture
- DTO pattern
- Repository pattern
- Global exception handling

## 📄 License

This project is for educational and personal use.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Support

For issues or questions:
1. Check [Troubleshooting](#-troubleshooting) section
2. Review API documentation
3. Check backend logs
4. Verify database connection
5. Test API endpoints independently

---

**Happy tracking! 📊💰**
