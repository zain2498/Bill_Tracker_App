# Bill Tracker & Expense Manager 📊💰

A full-stack Progressive Web App (PWA) for tracking bills and managing expenses with **Spring Boot backend** and **PostgreSQL database**.

## 🎉 New: Backend Integration Complete!

This application has been **fully refactored** to use:
- ✅ **Spring Boot 3.2** REST API backend
- ✅ **PostgreSQL** database for persistent storage
- ✅ **Layered architecture** (Controller → Service → Repository)
- ✅ **Production-ready** with comprehensive documentation

**All data is now persisted in the database** - no more localStorage! 🚀

## Features

- 📝 Add and manage bills with due dates
- 💰 Track daily expenses
- 🔔 Browser notifications for upcoming bills
- 📊 Monthly summary and analytics
- 🌓 Dark/Light mode toggle
- 📱 Mobile-first responsive design
- 💾 Offline support with Service Worker
- 🔐 Local data storage (no server required)

## Tech Stack

### Frontend
- React 18 with Hooks & Context API
- React Router for navigation
- TailwindCSS for styling
- Vite for fast development
- Service Worker for PWA capabilities
- Browser Notification API

### Backend (NEW!)
- Spring Boot 3.2
- Spring Data JPA
- Hibernate ORM
- PostgreSQL 12+
- Maven
- Lombok

### Architecture
- RESTful API design
- Layered architecture (Controller → Service → Repository)
- DTO pattern for data transfer
- Global exception handling
- CORS enabled

## 🚀 Quick Start

### Prerequisites
- Java 17+ 
- PostgreSQL 12+
- Node.js 16+

### 1. Database Setup
```sql
CREATE DATABASE billtracker_db;
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your database credentials
mvn spring-boot:run
```
Backend runs at: http://localhost:8080

### 3. Frontend Setup
```bash
npm install
npm run dev
```
Frontend runs at: http://localhost:5173

## 📚 Complete Documentation

- **[🏁 Setup Checklist](SETUP_CHECKLIST.md)** - Step-by-step setup guide
- **[📖 Full Project Guide](FULL_PROJECT_README.md)** - Comprehensive overview
- **[🔌 API Documentation](API_DOCUMENTATION.md)** - Complete API reference
- **[🔧 Integration Guide](INTEGRATION_GUIDE.md)** - Frontend-backend integration
- **[🏗️ Architecture](ARCHITECTURE.md)** - System architecture diagrams
- **[⚡ Quick Reference](QUICK_REFERENCE.md)** - Commands and URLs
- **[🗂️ Backend README](backend/README.md)** - Backend setup details
- **[📊 Sample Data](SAMPLE_DATA.md)** - Test data for quick setup
- **[📝 Refactoring Summary](REFACTORING_SUMMARY.md)** - What changed

## 🎯 Quick Scripts

### Windows
```batch
start-backend.bat   # Start Spring Boot backend
start-frontend.bat  # Start React frontend
```

### Linux/Mac
```bash
./start-backend.sh   # Start Spring Boot backend
./start-frontend.sh  # Start React frontend
```

## Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Page components
├── context/          # React Context for state management
├── utils/            # Utility functions
├── hooks/            # Custom React hooks
├── App.jsx           # Main app component
└── index.jsx         # Entry point
```

## Usage

1. **Add Bills**: Navigate to Add Bill and enter bill details
2. **Add Expenses**: Track daily expenses with categories
3. **View Lists**: See all bills and expenses in organized lists
4. **Settings**: Toggle dark mode and manage notification preferences
5. **Notifications**: Allow browser notifications to get reminders

## 🔗 Additional Resources

- **Backend Details:** [backend/README.md](backend/README.md)
- **Sample Test Data:** [SAMPLE_DATA.md](SAMPLE_DATA.md)
- **Architecture Diagrams:** [ARCHITECTURE.md](ARCHITECTURE.md)
- **Refactoring Summary:** [REFACTORING_SUMMARY.md](REFACTORING_SUMMARY.md)

## 🐛 Troubleshooting

See [SETUP_CHECKLIST.md](SETUP_CHECKLIST.md) for comprehensive troubleshooting guide.

**Quick fixes:**
- Backend issues → Check PostgreSQL, verify `.env` credentials
- Frontend issues → Ensure backend is running at :8080
- CORS errors → Update `application.yml` allowed origins

## 📄 License

MIT

---

**🎉 Full-stack application with Spring Boot backend, React frontend, and PostgreSQL database!**
