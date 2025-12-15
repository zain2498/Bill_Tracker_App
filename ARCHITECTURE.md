# Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│                    (React + Vite)                            │
│                   http://localhost:5173                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Pages     │  │ Components  │  │   Context   │         │
│  │             │  │             │  │             │         │
│  │ - Home      │  │ - BillCard  │  │ AppContext  │         │
│  │ - BillsList │  │ - Header    │  │ (State)     │         │
│  │ - AddBill   │  │ - Forms     │  │             │         │
│  └─────────────┘  └─────────────┘  └──────┬──────┘         │
│         │                                   │                │
│         └───────────────┬───────────────────┘                │
│                         │                                    │
│                  ┌──────▼──────┐                            │
│                  │ apiService  │  ← API Integration Layer   │
│                  │   .js       │                            │
│                  └──────┬──────┘                            │
└─────────────────────────┼─────────────────────────────────┘
                          │
                          │ HTTP REST API
                          │ (JSON)
                          │
┌─────────────────────────▼─────────────────────────────────┐
│                       BACKEND                              │
│                   (Spring Boot 3.2)                        │
│                 http://localhost:8080/api                  │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌────────────────────────────────────────────────────┐   │
│  │              CONTROLLER LAYER                       │   │
│  │  ┌─────────────┐ ┌───────────────┐ ┌────────────┐ │   │
│  │  │    Bill     │ │   Expense     │ │  Category  │ │   │
│  │  │ Controller  │ │  Controller   │ │ Controller │ │   │
│  │  │             │ │               │ │            │ │   │
│  │  │ @RestCtrl   │ │  @RestCtrl    │ │ @RestCtrl  │ │   │
│  │  │ @Mapping    │ │  @Mapping     │ │ @Mapping   │ │   │
│  │  └─────┬───────┘ └───────┬───────┘ └──────┬─────┘ │   │
│  └────────┼─────────────────┼─────────────────┼───────┘   │
│           │                 │                 │            │
│  ┌────────▼─────────────────▼─────────────────▼───────┐   │
│  │              SERVICE LAYER                          │   │
│  │  ┌─────────────┐ ┌───────────────┐ ┌────────────┐ │   │
│  │  │    Bill     │ │   Expense     │ │  Category  │ │   │
│  │  │  Service    │ │   Service     │ │  Service   │ │   │
│  │  │             │ │               │ │            │ │   │
│  │  │ @Service    │ │  @Service     │ │ @Service   │ │   │
│  │  │ Business    │ │  Business     │ │ Business   │ │   │
│  │  │ Logic       │ │  Logic        │ │ Logic      │ │   │
│  │  └─────┬───────┘ └───────┬───────┘ └──────┬─────┘ │   │
│  └────────┼─────────────────┼─────────────────┼───────┘   │
│           │                 │                 │            │
│  ┌────────▼─────────────────▼─────────────────▼───────┐   │
│  │            REPOSITORY LAYER                         │   │
│  │  ┌─────────────┐ ┌───────────────┐ ┌────────────┐ │   │
│  │  │    Bill     │ │   Expense     │ │  Category  │ │   │
│  │  │ Repository  │ │  Repository   │ │ Repository │ │   │
│  │  │             │ │               │ │            │ │   │
│  │  │ @Repository │ │  @Repository  │ │@Repository │ │   │
│  │  │ JPA         │ │  JPA          │ │ JPA        │ │   │
│  │  └─────┬───────┘ └───────┬───────┘ └──────┬─────┘ │   │
│  └────────┼─────────────────┼─────────────────┼───────┘   │
│           │                 │                 │            │
│  ┌────────▼─────────────────▼─────────────────▼───────┐   │
│  │              ENTITY LAYER                           │   │
│  │  ┌─────────────┐ ┌───────────────┐ ┌────────────┐ │   │
│  │  │    Bill     │ │   Expense     │ │  Category  │ │   │
│  │  │   Entity    │ │   Entity      │ │  Entity    │ │   │
│  │  │             │ │               │ │            │ │   │
│  │  │ @Entity     │ │  @Entity      │ │ @Entity    │ │   │
│  │  │ @Table      │ │  @Table       │ │ @Table     │ │   │
│  │  └─────────────┘ └───────────────┘ └────────────┘ │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         CROSS-CUTTING CONCERNS                       │   │
│  │                                                      │   │
│  │  • Global Exception Handler (@RestControllerAdvice) │   │
│  │  • DTO Mappers (Entity ↔ DTO)                       │   │
│  │  • CORS Configuration                                │   │
│  │  • Validation (@Valid, @NotNull, etc.)              │   │
│  │  • Data Initializer (Default categories)            │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          │ JDBC
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                     DATABASE                                │
│                  (PostgreSQL 12+)                           │
│                localhost:5432/billtracker_db                │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │    bills     │  │   expenses   │  │  categories  │     │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤     │
│  │ id           │  │ id           │  │ id           │     │
│  │ title        │  │ title        │  │ name         │     │
│  │ amount       │  │ amount       │  │ type         │     │
│  │ due_date     │  │ date         │  └──────────────┘     │
│  │ category     │  │ category     │                        │
│  │ notes        │  │ notes        │                        │
│  │ created_at   │  │ created_at   │                        │
│  │ updated_at   │  │ updated_at   │                        │
│  └──────────────┘  └──────────────┘                        │
│                                                              │
│  Indexes: due_date, category, date                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Request Flow Example

### Creating a Bill

```
┌──────────┐
│  USER    │
└────┬─────┘
     │ 1. Fill form and click "Add Bill"
     ▼
┌────────────────────────────────┐
│  Frontend (AddBill.jsx)        │
│  - Validates input             │
│  - Prepares data               │
└────┬───────────────────────────┘
     │ 2. api.bills.create(billData)
     ▼
┌────────────────────────────────┐
│  apiService.js                 │
│  - POST /api/bills             │
│  - Adds headers                │
│  - Handles errors              │
└────┬───────────────────────────┘
     │ 3. HTTP POST with JSON body
     ▼
┌────────────────────────────────┐
│  BillController.createBill()   │
│  - @PostMapping                │
│  - Validates with @Valid       │
│  - Returns 201 Created         │
└────┬───────────────────────────┘
     │ 4. billService.createBill()
     ▼
┌────────────────────────────────┐
│  BillService.createBill()      │
│  - Maps DTO to Entity          │
│  - Business logic              │
│  - Calls repository            │
└────┬───────────────────────────┘
     │ 5. billRepository.save()
     ▼
┌────────────────────────────────┐
│  BillRepository (JPA)          │
│  - Generates ID                │
│  - Sets timestamps             │
│  - Saves to database           │
└────┬───────────────────────────┘
     │ 6. INSERT INTO bills...
     ▼
┌────────────────────────────────┐
│  PostgreSQL Database           │
│  - Persists data               │
│  - Returns saved entity        │
└────┬───────────────────────────┘
     │ 7. Returns saved Bill entity
     ▼
┌────────────────────────────────┐
│  BillService                   │
│  - Maps Entity to DTO          │
│  - Returns BillDTO             │
└────┬───────────────────────────┘
     │ 8. Returns BillDTO
     ▼
┌────────────────────────────────┐
│  BillController                │
│  - Wraps in ResponseEntity     │
│  - Status: 201 Created         │
└────┬───────────────────────────┘
     │ 9. JSON response
     ▼
┌────────────────────────────────┐
│  apiService.js                 │
│  - Parses JSON                 │
│  - Returns data                │
└────┬───────────────────────────┘
     │ 10. Updates state
     ▼
┌────────────────────────────────┐
│  Frontend (AppContext)         │
│  - Updates bills array         │
│  - Re-renders UI               │
└────┬───────────────────────────┘
     │ 11. Shows success message
     ▼
┌──────────┐
│  USER    │
│  Sees    │
│  new bill│
└──────────┘
```

## Data Flow Diagram

```
                  CREATE
┌─────────┐                    ┌──────────┐
│ Browser │ ──── POST ──────▶  │ Backend  │
│         │                    │          │
│ React   │ ◀─── 201 + JSON ── │ Spring   │
└─────────┘                    │ Boot     │
                               └────┬─────┘
                                    │
                  READ              │ JPA/
┌─────────┐                    ┌────▼─────┐    Hibernate
│ Browser │ ──── GET ───────▶  │ Backend  │ ◀────┬────▶
│         │                    │          │      │
│ React   │ ◀─── 200 + JSON ── │ Spring   │      │
└─────────┘                    │ Boot     │      │
                               └────┬─────┘      │
                  UPDATE            │            │
┌─────────┐                    ┌────▼─────┐      │
│ Browser │ ──── PUT ───────▶  │ Backend  │      │
│         │                    │          │      │
│ React   │ ◀─── 200 + JSON ── │ Spring   │      │
└─────────┘                    │ Boot     │      │
                               └────┬─────┘      │
                  DELETE            │            │
┌─────────┐                    ┌────▼─────┐      │
│ Browser │ ──── DELETE ────▶  │ Backend  │      │
│         │                    │          │      │
│ React   │ ◀─── 204 ────────  │ Spring   │      │
└─────────┘                    │ Boot     │      │
                               └────┬─────┘      │
                                    │            │
                               ┌────▼────────────▼─┐
                               │   PostgreSQL      │
                               │   Database        │
                               │                   │
                               │ • bills table     │
                               │ • expenses table  │
                               │ • categories      │
                               └───────────────────┘
```

## Technology Stack Visual

```
┌─────────────────────────────────────────────────────────┐
│                      FRONTEND                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  React   │  │   Vite   │  │ Tailwind │             │
│  │    18    │  │          │  │   CSS    │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  React   │  │ Context  │  │  Fetch   │             │
│  │  Router  │  │   API    │  │   API    │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
                         │
                    REST API
                         │
┌─────────────────────────────────────────────────────────┐
│                      BACKEND                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Spring  │  │  Spring  │  │ Hibernate│             │
│  │  Boot    │  │   Data   │  │   ORM    │             │
│  │   3.2    │  │    JPA   │  │          │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Lombok  │  │  Maven   │  │   YAML   │             │
│  │          │  │          │  │  Config  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
                         │
                       JDBC
                         │
┌─────────────────────────────────────────────────────────┐
│                     DATABASE                            │
│  ┌──────────────────────────────────────────┐           │
│  │          PostgreSQL 12+                  │           │
│  │                                          │           │
│  │  • ACID Transactions                    │           │
│  │  • Relational Data                      │           │
│  │  • Indexes for Performance              │           │
│  │  • Auto-generated IDs                   │           │
│  └──────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
                    DEVELOPMENT
┌───────────────────────────────────────────────┐
│  localhost:5173  ←→  localhost:8080  ←→  DB  │
│   (Frontend)         (Backend)     (Local)    │
└───────────────────────────────────────────────┘

                    PRODUCTION
┌─────────────────────────────────────────────────────────┐
│                                                          │
│  ┌────────────┐     ┌────────────┐     ┌────────────┐ │
│  │  CDN/Host  │ ──▶ │   API      │ ──▶ │  Database  │ │
│  │            │     │   Server   │     │  Server    │ │
│  │  Netlify/  │     │            │     │            │ │
│  │  Vercel    │     │  AWS/      │     │  AWS RDS/  │ │
│  │            │     │  Heroku    │     │  Heroku    │ │
│  └────────────┘     └────────────┘     └────────────┘ │
│       │                   │                   │         │
│    HTTPS              HTTPS               SSL/TLS      │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

This architecture provides:
✅ Clean separation of concerns
✅ Easy to test and maintain
✅ Scalable and extensible
✅ Industry-standard patterns
✅ Production-ready structure
