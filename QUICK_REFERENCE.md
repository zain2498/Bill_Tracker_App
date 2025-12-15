# 📋 Quick Reference Card

## 🚀 Starting the Application

### Windows
```batch
# Terminal 1 - Backend
start-backend.bat

# Terminal 2 - Frontend
start-frontend.bat
```

### Linux/Mac
```bash
# Terminal 1 - Backend
./start-backend.sh

# Terminal 2 - Frontend
./start-frontend.sh
```

---

## 🌐 URLs

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8080/api
- **Test Backend:** http://localhost:8080/api/bills

---

## 📁 Configuration Files

### Backend `.env` (backend/.env)
```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=billtracker_db
DB_USERNAME=postgres
DB_PASSWORD=your_password
SERVER_PORT=8080
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Frontend `.env` (root/.env)
```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 🗄️ Database Commands

```sql
-- Create database
CREATE DATABASE billtracker_db;

-- Connect to database
\c billtracker_db

-- List tables
\dt

-- View bills
SELECT * FROM bills;

-- View expenses
SELECT * FROM expenses;

-- View categories
SELECT * FROM categories;
```

---

## 🔧 Common Commands

### Backend
```bash
cd backend

# Run normally
mvn spring-boot:run

# Run with dev profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Build JAR
mvn clean package

# Run JAR
java -jar target/bill-tracker-api-1.0.0.jar
```

### Frontend
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🧪 Testing API

### Get all bills
```bash
curl http://localhost:8080/api/bills
```

### Create bill
```bash
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Bill",
    "amount": 100.00,
    "dueDate": "2024-12-31",
    "category": "Utilities",
    "notes": "Test note"
  }'
```

### Get categories
```bash
curl http://localhost:8080/api/categories
```

---

## 🐛 Quick Troubleshooting

### Backend won't start
1. Check PostgreSQL is running
2. Verify credentials in `.env`
3. Check port 8080 is free

### Frontend can't connect
1. Verify backend is running
2. Check `.env` has correct API URL
3. Check CORS in `application.yml`

### Database connection fails
```bash
# Test PostgreSQL connection
psql -U postgres -d billtracker_db

# If fails, check:
# - PostgreSQL service running
# - Username and password correct
# - Database exists
```

### Port already in use
```bash
# Change backend port in application.yml
server:
  port: 8081

# Change frontend port
npm run dev -- --port 3000
```

---

## 📊 Default Categories

**Bills:**
- Utilities, Rent, Insurance, Internet, Phone, Subscription, Other

**Expenses:**
- Food, Transport, Shopping, Entertainment, Healthcare, Education, Bills, Rent, Other

---

## 🔑 Key Files to Know

| File | Purpose |
|------|---------|
| `backend/src/main/resources/application.yml` | Backend configuration |
| `backend/.env` | Database credentials |
| `.env` | Frontend API URL |
| `src/services/apiService.js` | API calls |
| `src/context/AppContext.jsx` | Global state |

---

## 📚 Documentation Quick Links

- **Setup:** [SETUP_CHECKLIST.md](SETUP_CHECKLIST.md)
- **API Reference:** [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Integration:** [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)
- **Backend Guide:** [backend/README.md](backend/README.md)
- **Project Overview:** [FULL_PROJECT_README.md](FULL_PROJECT_README.md)
- **Summary:** [REFACTORING_SUMMARY.md](REFACTORING_SUMMARY.md)

---

## 🎯 Development Workflow

1. Start PostgreSQL
2. Start backend (`start-backend.bat/sh`)
3. Start frontend (`start-frontend.bat/sh`)
4. Make changes
5. Test in browser
6. Check logs if issues

---

## 💡 Useful Keyboard Shortcuts

- **Browser Console:** F12
- **Refresh:** Ctrl+R (Cmd+R on Mac)
- **Hard Refresh:** Ctrl+Shift+R (Cmd+Shift+R on Mac)
- **Stop Terminal:** Ctrl+C

---

## 🎨 Project Structure (Simplified)

```
backend/
├── src/main/java/com/billtracker/
│   ├── controller/     → REST endpoints
│   ├── service/        → Business logic
│   ├── repository/     → Database access
│   ├── entity/         → Database tables
│   └── dto/            → API request/response
└── src/main/resources/
    └── application.yml → Configuration

src/
├── services/
│   └── apiService.js   → API calls
├── context/
│   └── AppContext.jsx  → State management
├── pages/              → Page components
└── components/         → UI components
```

---

## ✅ Success Indicators

✅ Backend logs show "Started BillTrackerApplication"
✅ `curl http://localhost:8080/api/bills` returns JSON
✅ Frontend loads without console errors
✅ Can create and see bills/expenses
✅ Data persists after refresh

---

## 🆘 Emergency Commands

```bash
# Kill process on port 8080 (Windows)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Kill process on port 8080 (Linux/Mac)
lsof -ti:8080 | xargs kill -9

# Reset database (careful!)
DROP DATABASE billtracker_db;
CREATE DATABASE billtracker_db;

# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Reset Maven
mvn clean
rm -rf ~/.m2/repository
```

---

**Keep this handy while developing! 📌**
