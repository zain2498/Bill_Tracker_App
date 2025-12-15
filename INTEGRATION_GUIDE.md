# Bill Tracker & Expense Manager - Frontend Integration Guide

## Overview
The frontend has been refactored to use REST APIs instead of localStorage. All data is now persisted in the PostgreSQL database via the Spring Boot backend.

## Prerequisites
- Node.js 16+ installed
- Backend server running on http://localhost:8080
- PostgreSQL database configured

## Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

For different environments:

**.env.development**
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

**.env.production**
```env
VITE_API_BASE_URL=https://your-production-api.com/api
```

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Backend First
Make sure the Spring Boot backend is running before starting the frontend:
```bash
cd backend
mvn spring-boot:run
```

Verify backend is running at: http://localhost:8080/api/bills

### 3. Start Frontend
```bash
npm run dev
```

The app will be available at: http://localhost:5173 (or http://localhost:3000)

## Changes from localStorage to API

### What Changed

#### 1. **API Service Layer** (`src/services/apiService.js`)
- Centralized REST API communication
- Handles all HTTP requests (GET, POST, PUT, DELETE)
- Error handling and response parsing
- Supports bills, expenses, and categories endpoints

#### 2. **App Context** (`src/context/AppContext.jsx`)
- All CRUD operations are now async
- Fetches data from API on initialization
- Error handling for API failures
- Settings and theme still use localStorage (user preferences)

#### 3. **Component Updates**
- `AddBill.jsx` and `AddExpense.jsx` - Async form submission
- `BillsList.jsx` and `ExpensesList.jsx` - Async delete operations
- Error alerts for failed API calls

### What Stayed the Same

✅ **UI/UX unchanged** - All components look and work the same
✅ **User preferences** - Settings and theme remain in localStorage
✅ **Notifications** - Reminder system continues to work
✅ **Routing** - No changes to navigation
✅ **Component structure** - No component hierarchy changes

## API Integration Details

### Bills Operations
```javascript
import api from '../services/apiService';

// Get all bills
const bills = await api.bills.getAll();

// Create bill
const newBill = await api.bills.create({
  title: 'Electricity',
  amount: 150.50,
  dueDate: '2024-12-25',
  category: 'Utilities',
  notes: 'Monthly payment'
});

// Update bill
await api.bills.update(billId, updatedData);

// Delete bill
await api.bills.delete(billId);

// Get overdue bills
const overdueBills = await api.bills.getOverdue();

// Get upcoming bills (next 7 days)
const upcomingBills = await api.bills.getUpcoming(7);
```

### Expenses Operations
```javascript
// Get all expenses
const expenses = await api.expenses.getAll();

// Create expense
const newExpense = await api.expenses.create({
  title: 'Groceries',
  amount: 85.30,
  date: '2024-12-15',
  category: 'Food',
  notes: 'Weekly shopping'
});

// Update expense
await api.expenses.update(expenseId, updatedData);

// Delete expense
await api.expenses.delete(expenseId);

// Get by category
const foodExpenses = await api.expenses.getByCategory('Food');
```

### Error Handling
```javascript
try {
  await api.bills.create(billData);
} catch (error) {
  console.error('Error:', error);
  // error object contains:
  // - status: HTTP status code
  // - message: Error message
  // - validationErrors: Field validation errors (if any)
  
  if (error.status === 404) {
    alert('Resource not found');
  } else if (error.status === 400) {
    console.log('Validation errors:', error.validationErrors);
  } else {
    alert('An error occurred: ' + error.message);
  }
}
```

## Data Format Changes

### ID Format
- **Before (localStorage):** String IDs like `"1234567890123"`
- **After (API):** Numeric IDs like `1`, `2`, `3`

### Date Fields
- **Format:** ISO date strings like `"2024-12-25"`
- **Due Date:** `dueDate` for bills
- **Date:** `date` for expenses

### Timestamps
- **createdAt:** Automatically set by backend
- **updatedAt:** Automatically updated by backend

### Amount
- **Type:** Number (BigDecimal in backend)
- **Precision:** Up to 8 integer digits, 2 decimal places
- **Example:** `150.50`, `1234.99`

## Testing the Integration

### 1. Check API Connection
```javascript
// Open browser console on the app
await fetch('http://localhost:8080/api/bills')
  .then(r => r.json())
  .then(console.log)
```

### 2. Verify CORS
If you see CORS errors:
- Check backend `application.yml` has correct `cors.allowed-origins`
- Restart backend after changes
- Clear browser cache

### 3. Test CRUD Operations
1. **Create** - Add a new bill/expense via the UI
2. **Read** - Verify it appears in the list
3. **Update** - Edit the item
4. **Delete** - Remove the item
5. **Refresh** - Reload page to verify persistence

## Troubleshooting

### Issue: "Network error. Please check your connection."
**Solution:**
1. Verify backend is running: `curl http://localhost:8080/api/bills`
2. Check API URL in `.env` file
3. Ensure no firewall blocking port 8080

### Issue: CORS errors in browser console
**Solution:**
1. Update backend `application.yml`:
   ```yaml
   cors:
     allowed-origins: http://localhost:3000,http://localhost:5173
   ```
2. Restart backend
3. Hard refresh browser (Ctrl+Shift+R)

### Issue: Data not persisting
**Solution:**
1. Check backend logs for errors
2. Verify database connection in backend
3. Check browser Network tab for failed API calls
4. Verify API responses contain saved data with IDs

### Issue: Validation errors when creating bills/expenses
**Solution:**
1. Check that all required fields are filled
2. Ensure amount is greater than 0
3. Verify date format is correct
4. Check backend logs for validation details

### Issue: Old data still showing from localStorage
**Solution:**
Clear localStorage:
```javascript
// In browser console
localStorage.clear();
location.reload();
```

## Performance Considerations

### Loading States
The app shows a loading spinner while fetching data from the API. This is normal and indicates the app is communicating with the backend.

### Caching Strategy
- Data is fetched on app initialization
- State is maintained in React context
- Only changed data triggers new API calls

### Optimization Tips
1. **Backend should be on same network** for development
2. **Use production build** for deployment: `npm run build`
3. **Enable HTTP/2** on production backend
4. **Consider implementing pagination** for large datasets

## Migration from localStorage

### Exporting Old Data
If you had data in localStorage before the refactor:

```javascript
// Run in browser console before updating
const oldBills = JSON.parse(localStorage.getItem('billTracker_bills') || '[]');
const oldExpenses = JSON.parse(localStorage.getItem('billTracker_expenses') || '[]');

// Save to file
const data = { bills: oldBills, expenses: oldExpenses };
console.log(JSON.stringify(data, null, 2));
```

### Importing Data to Backend
Use the API to recreate your data:

```javascript
// Example script to import old bills
const oldBills = [...]; // Your old data

for (const bill of oldBills) {
  await fetch('http://localhost:8080/api/bills', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: bill.title,
      amount: parseFloat(bill.amount),
      dueDate: bill.dueDate,
      category: bill.category,
      notes: bill.notes || ''
    })
  });
}
```

## Deployment

### Frontend Deployment

1. **Update `.env.production`** with production API URL
2. **Build the app:**
   ```bash
   npm run build
   ```
3. **Deploy** the `dist` folder to your hosting service (Netlify, Vercel, etc.)

### Backend Deployment

1. **Update** `application.yml` with production database credentials
2. **Build** the JAR:
   ```bash
   cd backend
   mvn clean package -DskipTests
   ```
3. **Deploy** `target/bill-tracker-api-1.0.0.jar` to your server
4. **Run:**
   ```bash
   java -jar bill-tracker-api-1.0.0.jar --spring.profiles.active=prod
   ```

### Environment Variables for Production

**Backend (.env or system variables):**
```bash
DB_HOST=your-production-db-host
DB_PORT=5432
DB_NAME=billtracker_db
DB_USERNAME=your_db_user
DB_PASSWORD=your_secure_password
CORS_ORIGINS=https://your-frontend-url.com
```

**Frontend (.env.production):**
```bash
VITE_API_BASE_URL=https://your-backend-api.com/api
```

## Best Practices

1. ✅ **Always start backend before frontend** during development
2. ✅ **Use environment variables** for API URLs
3. ✅ **Handle errors gracefully** with user-friendly messages
4. ✅ **Test API connectivity** before reporting bugs
5. ✅ **Keep backend and frontend in sync** when making changes
6. ✅ **Use HTTPS** in production for secure communication

## Support

For issues:
1. Check backend logs for API errors
2. Check browser console for frontend errors
3. Verify database connectivity
4. Test API endpoints with curl/Postman
5. Review network tab in browser DevTools
