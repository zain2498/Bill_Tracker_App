# API Endpoints Reference

Base URL: `http://localhost:8080/api`

## Bills Endpoints

### GET /bills
Get all bills (sorted by due date ascending)

**Response:**
```json
[
  {
    "id": 1,
    "title": "Electricity Bill",
    "amount": 150.50,
    "dueDate": "2024-12-25",
    "category": "Utilities",
    "notes": "Monthly payment",
    "createdAt": "2024-12-01T10:30:00",
    "updatedAt": "2024-12-01T10:30:00"
  }
]
```

### GET /bills/{id}
Get bill by ID

**Response:** Single bill object

### POST /bills
Create new bill

**Request Body:**
```json
{
  "title": "Electricity Bill",
  "amount": 150.50,
  "dueDate": "2024-12-25",
  "category": "Utilities",
  "notes": "Monthly payment"
}
```

**Response:** Created bill object (201 Created)

### PUT /bills/{id}
Update existing bill

**Request Body:** Same as POST

**Response:** Updated bill object

### DELETE /bills/{id}
Delete bill

**Response:** 204 No Content

### GET /bills/category/{category}
Get bills by category

**Example:** `/bills/category/Utilities`

### GET /bills/overdue
Get overdue bills (due date before today)

### GET /bills/upcoming?days=7
Get upcoming bills in next N days

**Query Parameter:**
- `days` (default: 7) - Number of days to look ahead

### GET /bills/date-range?startDate=2024-01-01&endDate=2024-12-31
Get bills within date range

**Query Parameters:**
- `startDate` (required) - Start date (YYYY-MM-DD)
- `endDate` (required) - End date (YYYY-MM-DD)

---

## Expenses Endpoints

### GET /expenses
Get all expenses (sorted by date descending)

**Response:**
```json
[
  {
    "id": 1,
    "title": "Grocery Shopping",
    "amount": 85.30,
    "date": "2024-12-15",
    "category": "Food",
    "notes": "Weekly groceries",
    "createdAt": "2024-12-15T14:20:00",
    "updatedAt": "2024-12-15T14:20:00"
  }
]
```

### GET /expenses/{id}
Get expense by ID

**Response:** Single expense object

### POST /expenses
Create new expense

**Request Body:**
```json
{
  "title": "Grocery Shopping",
  "amount": 85.30,
  "date": "2024-12-15",
  "category": "Food",
  "notes": "Weekly groceries"
}
```

**Response:** Created expense object (201 Created)

### PUT /expenses/{id}
Update existing expense

**Request Body:** Same as POST

**Response:** Updated expense object

### DELETE /expenses/{id}
Delete expense

**Response:** 204 No Content

### GET /expenses/category/{category}
Get expenses by category

**Example:** `/expenses/category/Food`

### GET /expenses/date-range?startDate=2024-01-01&endDate=2024-12-31
Get expenses within date range

**Query Parameters:**
- `startDate` (required) - Start date (YYYY-MM-DD)
- `endDate` (required) - End date (YYYY-MM-DD)

---

## Categories Endpoints

### GET /categories
Get all categories

**Response:**
```json
[
  {
    "id": 1,
    "name": "Utilities",
    "type": "BILL"
  },
  {
    "id": 8,
    "name": "Food",
    "type": "EXPENSE"
  }
]
```

### GET /categories/type/{type}
Get categories by type

**Types:** `BILL` or `EXPENSE`

**Example:** `/categories/type/BILL`

### GET /categories/{id}
Get category by ID

**Response:** Single category object

---

## Error Responses

### 400 Bad Request (Validation Error)
```json
{
  "timestamp": "2024-12-16T10:30:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "Invalid input data",
  "path": "/api/bills",
  "validationErrors": {
    "amount": "Amount must be greater than 0",
    "title": "Title is required"
  }
}
```

### 404 Not Found
```json
{
  "timestamp": "2024-12-16T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Bill not found with id: 123",
  "path": "/api/bills/123"
}
```

### 500 Internal Server Error
```json
{
  "timestamp": "2024-12-16T10:30:00",
  "status": 500,
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "path": "/api/bills"
}
```

---

## Validation Rules

### Bills
- `title`: Required, max 255 characters
- `amount`: Required, greater than 0, max 8 integer digits and 2 decimal places
- `dueDate`: Required, date format (YYYY-MM-DD)
- `category`: Required, max 50 characters
- `notes`: Optional, max 2000 characters

### Expenses
- `title`: Required, max 255 characters
- `amount`: Required, greater than 0, max 8 integer digits and 2 decimal places
- `date`: Required, date format (YYYY-MM-DD)
- `category`: Required, max 50 characters
- `notes`: Optional, max 2000 characters

---

## CORS Configuration

The backend allows requests from:
- `http://localhost:3000` (Create React App default)
- `http://localhost:5173` (Vite default)

Additional origins can be configured in `application.yml`:
```yaml
cors:
  allowed-origins: http://localhost:3000,http://localhost:5173,http://your-app.com
```

---

## Testing with cURL

### Create Bill
```bash
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Internet Bill",
    "amount": 59.99,
    "dueDate": "2024-12-20",
    "category": "Internet",
    "notes": "Monthly subscription"
  }'
```

### Get All Bills
```bash
curl http://localhost:8080/api/bills
```

### Update Bill
```bash
curl -X PUT http://localhost:8080/api/bills/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Internet Bill - Updated",
    "amount": 64.99,
    "dueDate": "2024-12-20",
    "category": "Internet",
    "notes": "Price increased"
  }'
```

### Delete Bill
```bash
curl -X DELETE http://localhost:8080/api/bills/1
```

### Get Overdue Bills
```bash
curl http://localhost:8080/api/bills/overdue
```

### Create Expense
```bash
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Gas Station",
    "amount": 45.00,
    "date": "2024-12-16",
    "category": "Transport",
    "notes": "Fuel"
  }'
```

---

## Testing with JavaScript/Fetch

```javascript
// Get all bills
fetch('http://localhost:8080/api/bills')
  .then(res => res.json())
  .then(console.log);

// Create bill
fetch('http://localhost:8080/api/bills', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Phone Bill',
    amount: 45.00,
    dueDate: '2024-12-25',
    category: 'Phone',
    notes: 'Monthly plan'
  })
})
  .then(res => res.json())
  .then(console.log);

// Update bill
fetch('http://localhost:8080/api/bills/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Phone Bill - Updated',
    amount: 50.00,
    dueDate: '2024-12-25',
    category: 'Phone',
    notes: 'Plan upgraded'
  })
})
  .then(res => res.json())
  .then(console.log);

// Delete bill
fetch('http://localhost:8080/api/bills/1', {
  method: 'DELETE'
})
  .then(res => console.log('Deleted:', res.status));
```
