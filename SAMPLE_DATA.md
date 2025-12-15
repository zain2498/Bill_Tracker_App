# Sample Test Data

Use this data to quickly populate your database for testing.

## Sample Bills

### Bill 1 - Electricity
```json
{
  "title": "Electricity Bill",
  "amount": 150.50,
  "dueDate": "2024-12-25",
  "category": "Utilities",
  "notes": "Monthly electricity payment"
}
```

### Bill 2 - Internet
```json
{
  "title": "Internet Service",
  "amount": 59.99,
  "dueDate": "2024-12-20",
  "category": "Internet",
  "notes": "Fiber optic connection"
}
```

### Bill 3 - Phone
```json
{
  "title": "Mobile Phone",
  "amount": 45.00,
  "dueDate": "2024-12-15",
  "category": "Phone",
  "notes": "Unlimited data plan"
}
```

### Bill 4 - Rent
```json
{
  "title": "Monthly Rent",
  "amount": 1200.00,
  "dueDate": "2024-12-01",
  "category": "Rent",
  "notes": "Apartment rent"
}
```

### Bill 5 - Insurance
```json
{
  "title": "Health Insurance",
  "amount": 350.00,
  "dueDate": "2024-12-10",
  "category": "Insurance",
  "notes": "Monthly premium"
}
```

---

## Sample Expenses

### Expense 1 - Groceries
```json
{
  "title": "Weekly Groceries",
  "amount": 125.50,
  "date": "2024-12-16",
  "category": "Food",
  "notes": "Supermarket shopping"
}
```

### Expense 2 - Gas
```json
{
  "title": "Gas Station",
  "amount": 45.00,
  "date": "2024-12-15",
  "category": "Transport",
  "notes": "Fuel for car"
}
```

### Expense 3 - Restaurant
```json
{
  "title": "Dinner Out",
  "amount": 68.25,
  "date": "2024-12-14",
  "category": "Food",
  "notes": "Dinner with friends"
}
```

### Expense 4 - Movie
```json
{
  "title": "Movie Tickets",
  "amount": 30.00,
  "date": "2024-12-13",
  "category": "Entertainment",
  "notes": "Weekend movie"
}
```

### Expense 5 - Pharmacy
```json
{
  "title": "Pharmacy",
  "amount": 25.50,
  "date": "2024-12-12",
  "category": "Healthcare",
  "notes": "Prescription medication"
}
```

### Expense 6 - Coffee
```json
{
  "title": "Coffee Shop",
  "amount": 12.75,
  "date": "2024-12-16",
  "category": "Food",
  "notes": "Morning coffee"
}
```

### Expense 7 - Uber
```json
{
  "title": "Uber Ride",
  "amount": 18.50,
  "date": "2024-12-15",
  "category": "Transport",
  "notes": "Ride to work"
}
```

### Expense 8 - Books
```json
{
  "title": "Bookstore",
  "amount": 45.99,
  "date": "2024-12-14",
  "category": "Education",
  "notes": "Programming books"
}
```

---

## Quick Import Script (PowerShell/Bash)

### Create All Bills
```bash
# Bill 1
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{"title":"Electricity Bill","amount":150.50,"dueDate":"2024-12-25","category":"Utilities","notes":"Monthly electricity payment"}'

# Bill 2
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{"title":"Internet Service","amount":59.99,"dueDate":"2024-12-20","category":"Internet","notes":"Fiber optic connection"}'

# Bill 3
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{"title":"Mobile Phone","amount":45.00,"dueDate":"2024-12-15","category":"Phone","notes":"Unlimited data plan"}'

# Bill 4
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{"title":"Monthly Rent","amount":1200.00,"dueDate":"2024-12-01","category":"Rent","notes":"Apartment rent"}'

# Bill 5
curl -X POST http://localhost:8080/api/bills \
  -H "Content-Type: application/json" \
  -d '{"title":"Health Insurance","amount":350.00,"dueDate":"2024-12-10","category":"Insurance","notes":"Monthly premium"}'
```

### Create All Expenses
```bash
# Expense 1
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Weekly Groceries","amount":125.50,"date":"2024-12-16","category":"Food","notes":"Supermarket shopping"}'

# Expense 2
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Gas Station","amount":45.00,"date":"2024-12-15","category":"Transport","notes":"Fuel for car"}'

# Expense 3
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Dinner Out","amount":68.25,"date":"2024-12-14","category":"Food","notes":"Dinner with friends"}'

# Expense 4
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Movie Tickets","amount":30.00,"date":"2024-12-13","category":"Entertainment","notes":"Weekend movie"}'

# Expense 5
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Pharmacy","amount":25.50,"date":"2024-12-12","category":"Healthcare","notes":"Prescription medication"}'

# Expense 6
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Coffee Shop","amount":12.75,"date":"2024-12-16","category":"Food","notes":"Morning coffee"}'

# Expense 7
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Uber Ride","amount":18.50,"date":"2024-12-15","category":"Transport","notes":"Ride to work"}'

# Expense 8
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Bookstore","amount":45.99,"date":"2024-12-14","category":"Education","notes":"Programming books"}'
```

---

## JavaScript Import Script

Save as `import-test-data.js` and run with `node import-test-data.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';

const bills = [
  {
    title: "Electricity Bill",
    amount: 150.50,
    dueDate: "2024-12-25",
    category: "Utilities",
    notes: "Monthly electricity payment"
  },
  {
    title: "Internet Service",
    amount: 59.99,
    dueDate: "2024-12-20",
    category: "Internet",
    notes: "Fiber optic connection"
  },
  {
    title: "Mobile Phone",
    amount: 45.00,
    dueDate: "2024-12-15",
    category: "Phone",
    notes: "Unlimited data plan"
  },
  {
    title: "Monthly Rent",
    amount: 1200.00,
    dueDate: "2024-12-01",
    category: "Rent",
    notes: "Apartment rent"
  },
  {
    title: "Health Insurance",
    amount: 350.00,
    dueDate: "2024-12-10",
    category: "Insurance",
    notes: "Monthly premium"
  }
];

const expenses = [
  {
    title: "Weekly Groceries",
    amount: 125.50,
    date: "2024-12-16",
    category: "Food",
    notes: "Supermarket shopping"
  },
  {
    title: "Gas Station",
    amount: 45.00,
    date: "2024-12-15",
    category: "Transport",
    notes: "Fuel for car"
  },
  {
    title: "Dinner Out",
    amount: 68.25,
    date: "2024-12-14",
    category: "Food",
    notes: "Dinner with friends"
  },
  {
    title: "Movie Tickets",
    amount: 30.00,
    date: "2024-12-13",
    category: "Entertainment",
    notes: "Weekend movie"
  },
  {
    title: "Pharmacy",
    amount: 25.50,
    date: "2024-12-12",
    category: "Healthcare",
    notes: "Prescription medication"
  },
  {
    title: "Coffee Shop",
    amount: 12.75,
    date: "2024-12-16",
    category: "Food",
    notes: "Morning coffee"
  },
  {
    title: "Uber Ride",
    amount: 18.50,
    date: "2024-12-15",
    category: "Transport",
    notes: "Ride to work"
  },
  {
    title: "Bookstore",
    amount: 45.99,
    date: "2024-12-14",
    category: "Education",
    notes: "Programming books"
  }
];

async function importData() {
  console.log('🚀 Starting data import...\n');
  
  // Import bills
  console.log('📋 Creating bills...');
  for (const bill of bills) {
    try {
      const response = await fetch(`${API_BASE_URL}/bills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bill)
      });
      if (response.ok) {
        const created = await response.json();
        console.log(`✅ Created: ${bill.title} (ID: ${created.id})`);
      } else {
        console.log(`❌ Failed: ${bill.title}`);
      }
    } catch (error) {
      console.log(`❌ Error creating ${bill.title}: ${error.message}`);
    }
  }
  
  console.log('\n💰 Creating expenses...');
  for (const expense of expenses) {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense)
      });
      if (response.ok) {
        const created = await response.json();
        console.log(`✅ Created: ${expense.title} (ID: ${created.id})`);
      } else {
        console.log(`❌ Failed: ${expense.title}`);
      }
    } catch (error) {
      console.log(`❌ Error creating ${expense.title}: ${error.message}`);
    }
  }
  
  console.log('\n✨ Import complete!');
  console.log('\n📊 Summary:');
  console.log(`   Bills created: ${bills.length}`);
  console.log(`   Expenses created: ${expenses.length}`);
  console.log('\n🌐 View at: http://localhost:5173');
}

importData().catch(console.error);
```

---

## Using from Browser Console

Open http://localhost:5173 and paste in browser console:

```javascript
// Create sample bills
const bills = [
  { title: "Electricity Bill", amount: 150.50, dueDate: "2024-12-25", category: "Utilities", notes: "Monthly payment" },
  { title: "Internet Service", amount: 59.99, dueDate: "2024-12-20", category: "Internet", notes: "Fiber optic" },
  { title: "Mobile Phone", amount: 45.00, dueDate: "2024-12-15", category: "Phone", notes: "Unlimited data" }
];

for (const bill of bills) {
  await fetch('http://localhost:8080/api/bills', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bill)
  }).then(r => r.json()).then(console.log);
}

// Create sample expenses
const expenses = [
  { title: "Weekly Groceries", amount: 125.50, date: "2024-12-16", category: "Food", notes: "Supermarket" },
  { title: "Gas Station", amount: 45.00, date: "2024-12-15", category: "Transport", notes: "Fuel" },
  { title: "Dinner Out", amount: 68.25, date: "2024-12-14", category: "Food", notes: "Dinner with friends" }
];

for (const expense of expenses) {
  await fetch('http://localhost:8080/api/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense)
  }).then(r => r.json()).then(console.log);
}
```

---

## SQL Insert Statements (Direct Database)

```sql
-- Insert bills
INSERT INTO bills (title, amount, due_date, category, notes, created_at, updated_at)
VALUES 
  ('Electricity Bill', 150.50, '2024-12-25', 'Utilities', 'Monthly electricity payment', NOW(), NOW()),
  ('Internet Service', 59.99, '2024-12-20', 'Internet', 'Fiber optic connection', NOW(), NOW()),
  ('Mobile Phone', 45.00, '2024-12-15', 'Phone', 'Unlimited data plan', NOW(), NOW()),
  ('Monthly Rent', 1200.00, '2024-12-01', 'Rent', 'Apartment rent', NOW(), NOW()),
  ('Health Insurance', 350.00, '2024-12-10', 'Insurance', 'Monthly premium', NOW(), NOW());

-- Insert expenses
INSERT INTO expenses (title, amount, date, category, notes, created_at, updated_at)
VALUES 
  ('Weekly Groceries', 125.50, '2024-12-16', 'Food', 'Supermarket shopping', NOW(), NOW()),
  ('Gas Station', 45.00, '2024-12-15', 'Transport', 'Fuel for car', NOW(), NOW()),
  ('Dinner Out', 68.25, '2024-12-14', 'Food', 'Dinner with friends', NOW(), NOW()),
  ('Movie Tickets', 30.00, '2024-12-13', 'Entertainment', 'Weekend movie', NOW(), NOW()),
  ('Pharmacy', 25.50, '2024-12-12', 'Healthcare', 'Prescription medication', NOW(), NOW()),
  ('Coffee Shop', 12.75, '2024-12-16', 'Food', 'Morning coffee', NOW(), NOW()),
  ('Uber Ride', 18.50, '2024-12-15', 'Transport', 'Ride to work', NOW(), NOW()),
  ('Bookstore', 45.99, '2024-12-14', 'Education', 'Programming books', NOW(), NOW());
```

---

## Verify Data

```bash
# Check bills
curl http://localhost:8080/api/bills | json_pp

# Check expenses
curl http://localhost:8080/api/expenses | json_pp

# Check count
curl http://localhost:8080/api/bills | json_pp | grep -c "\"id\""
curl http://localhost:8080/api/expenses | json_pp | grep -c "\"id\""
```

---

Choose your preferred method and populate your database for testing! 🎉
