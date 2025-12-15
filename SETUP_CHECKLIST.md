# Setup Checklist

## ✅ Initial Setup (One-time)

### 1. Prerequisites Installation
- [ ] Java 17+ installed
  - Verify: `java -version`
  - Download: https://adoptium.net/

- [ ] PostgreSQL 12+ installed
  - Verify: `psql --version`
  - Download: https://www.postgresql.org/download/

- [ ] Node.js 16+ installed
  - Verify: `node -v` and `npm -v`
  - Download: https://nodejs.org/

- [ ] Maven 3.6+ (optional, Maven Wrapper is included)
  - Verify: `mvn -v`

### 2. Database Setup
- [ ] Start PostgreSQL service
- [ ] Create database:
  ```sql
  CREATE DATABASE billtracker_db;
  ```
- [ ] Test connection:
  ```bash
  psql -U postgres -d billtracker_db
  ```

### 3. Backend Configuration
- [ ] Navigate to `backend` directory
- [ ] Copy `.env.example` to `.env`
  ```bash
  cd backend
  cp .env.example .env
  ```
- [ ] Edit `.env` with your database credentials:
  - DB_USERNAME=postgres
  - DB_PASSWORD=your_password
  - DB_NAME=billtracker_db
  - DB_HOST=localhost
  - DB_PORT=5432

### 4. Frontend Configuration
- [ ] Navigate to project root
- [ ] Copy `.env.example` to `.env`
  ```bash
  cp .env.example .env
  ```
- [ ] Verify API URL in `.env`:
  ```
  VITE_API_BASE_URL=http://localhost:8080/api
  ```

---

## 🚀 Running the Application

### Backend
- [ ] Open terminal in project root
- [ ] Run backend startup script:
  
  **Windows:**
  ```bash
  start-backend.bat
  ```
  
  **Linux/Mac:**
  ```bash
  chmod +x start-backend.sh
  ./start-backend.sh
  ```
  
  **Or manually:**
  ```bash
  cd backend
  mvn spring-boot:run
  ```

- [ ] Wait for "Started BillTrackerApplication" message
- [ ] Verify backend is running: http://localhost:8080/api/bills
- [ ] Check that categories are initialized (first run)

### Frontend
- [ ] Open NEW terminal in project root
- [ ] Run frontend startup script:
  
  **Windows:**
  ```bash
  start-frontend.bat
  ```
  
  **Linux/Mac:**
  ```bash
  chmod +x start-frontend.sh
  ./start-frontend.sh
  ```
  
  **Or manually:**
  ```bash
  npm install
  npm run dev
  ```

- [ ] Wait for "Local: http://localhost:5173" message
- [ ] Open browser at http://localhost:5173

---

## 🧪 Testing the Application

### 1. Backend API Tests
- [ ] Test GET bills:
  ```bash
  curl http://localhost:8080/api/bills
  ```
  Should return: `[]` (empty array initially)

- [ ] Test GET categories:
  ```bash
  curl http://localhost:8080/api/categories
  ```
  Should return list of default categories

- [ ] Test POST bill:
  ```bash
  curl -X POST http://localhost:8080/api/bills \
    -H "Content-Type: application/json" \
    -d '{
      "title": "Test Bill",
      "amount": 100.00,
      "dueDate": "2024-12-31",
      "category": "Utilities",
      "notes": "Test"
    }'
  ```
  Should return created bill with ID

### 2. Frontend Tests
- [ ] Open http://localhost:5173 in browser
- [ ] Verify loading spinner appears briefly
- [ ] Check no errors in browser console (F12)
- [ ] Navigate to "Add Bill" page
- [ ] Create a test bill
- [ ] Verify it appears in "Bills" list
- [ ] Edit the bill
- [ ] Delete the bill
- [ ] Repeat for expenses

### 3. Integration Tests
- [ ] Create a bill via frontend
- [ ] Verify it appears in API response:
  ```bash
  curl http://localhost:8080/api/bills
  ```
- [ ] Refresh browser page
- [ ] Verify data persists (loaded from database)
- [ ] Check backend logs for API calls

---

## 🔧 Troubleshooting Checklist

### Backend Issues

- [ ] **Port 8080 already in use**
  - Solution: Change port in `backend/src/main/resources/application.yml`
  - Or kill process using port 8080

- [ ] **Database connection failed**
  - Verify PostgreSQL is running
  - Check credentials in `.env`
  - Test connection: `psql -U postgres -d billtracker_db`

- [ ] **Maven build errors**
  - Clean and rebuild: `mvn clean install`
  - Update dependencies: `mvn clean install -U`

- [ ] **Tables not created**
  - Check hibernate ddl-auto in `application.yml`
  - Should be: `ddl-auto: update` or `create-drop` for dev

### Frontend Issues

- [ ] **API connection error**
  - Verify backend is running: `curl http://localhost:8080/api/bills`
  - Check `.env` has correct API URL
  - Check CORS settings in backend

- [ ] **Port 5173 already in use**
  - Stop other Vite instances
  - Or change port: `npm run dev -- --port 3000`

- [ ] **Module not found errors**
  - Delete `node_modules` and `package-lock.json`
  - Reinstall: `npm install`

- [ ] **CORS errors in browser console**
  - Check backend `application.yml` CORS settings
  - Verify origins include your frontend URL
  - Restart backend after changes

### Database Issues

- [ ] **Database doesn't exist**
  - Create it: `CREATE DATABASE billtracker_db;`

- [ ] **Authentication failed**
  - Check username and password in `.env`
  - Verify user has permissions: `GRANT ALL PRIVILEGES ON DATABASE billtracker_db TO postgres;`

- [ ] **Connection timeout**
  - Check PostgreSQL is running
  - Verify host and port in `.env`

---

## 📋 Development Workflow

### Daily Development
1. [ ] Start PostgreSQL
2. [ ] Run `start-backend.bat` (or .sh)
3. [ ] Wait for backend to start
4. [ ] Run `start-frontend.bat` (or .sh)
5. [ ] Open http://localhost:5173

### Making Changes

**Backend Changes:**
1. [ ] Edit Java files
2. [ ] Spring DevTools auto-restarts (or manually restart)
3. [ ] Test API endpoint
4. [ ] Verify in frontend

**Frontend Changes:**
1. [ ] Edit React files
2. [ ] Vite hot-reloads automatically
3. [ ] Verify changes in browser

### Before Committing
- [ ] Backend compiles without errors
- [ ] Frontend builds without errors: `npm run build`
- [ ] All tests pass
- [ ] No console errors
- [ ] API endpoints working
- [ ] No sensitive data in commits (.env files excluded)

---

## 🎯 Next Steps After Setup

1. **Explore the Application**
   - [ ] Create some bills and expenses
   - [ ] Try different categories
   - [ ] Test filtering and sorting
   - [ ] Check notifications

2. **Review Documentation**
   - [ ] Read [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
   - [ ] Read [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)
   - [ ] Read [backend/README.md](backend/README.md)

3. **Customize**
   - [ ] Add new categories
   - [ ] Modify validation rules
   - [ ] Customize UI theme
   - [ ] Add new features

4. **Production Deployment**
   - [ ] Set up production database
   - [ ] Configure production environment variables
   - [ ] Build frontend: `npm run build`
   - [ ] Build backend: `mvn clean package`
   - [ ] Deploy both services
   - [ ] Enable SSL/HTTPS
   - [ ] Set up monitoring

---

## ✨ Success Criteria

### You know everything is working when:
✅ Backend starts without errors
✅ Database tables are created automatically
✅ Default categories are populated
✅ Frontend loads without console errors
✅ Can create bills and expenses via UI
✅ Data persists after browser refresh
✅ Can edit and delete items
✅ API endpoints respond correctly
✅ No CORS errors in browser
✅ Loading states work properly

---

## 📞 Getting Help

If you encounter issues:

1. **Check Logs**
   - Backend: Terminal where backend is running
   - Frontend: Browser console (F12)
   - Database: PostgreSQL logs

2. **Verify Configuration**
   - Database credentials in `.env`
   - API URL in frontend `.env`
   - CORS settings in backend

3. **Test Independently**
   - Test backend API with curl
   - Test database connection with psql
   - Check frontend in isolation

4. **Review Documentation**
   - Backend README
   - API Documentation
   - Integration Guide
   - This checklist

---

**Ready to start? Follow the checklist from top to bottom! 🚀**
