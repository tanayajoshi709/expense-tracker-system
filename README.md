# ExpenseTracker System

A full-stack expense tracking application that lets a user log daily expenses and automatically
generates **monthly** and **yearly** expense reports (totals, category-wise breakup, transaction lists).
Built as a REST API backend with a lightweight web dashboard on top.

**Tech stack:** Java 17 · Spring Boot 3 · Spring Data JPA · MySQL · REST API · Swagger/Postman · HTML · CSS · JavaScript · Chart.js

## 1. Project structure

ExpenseTracker/
├── backend/                      # Spring Boot REST API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/expensetracker/
│       │   ├── ExpenseTrackerApplication.java
│       │   ├── model/            # Expense, Category (JPA entities)
│       │   ├── repository/       # Spring Data JPA repositories
│       │   ├── service/          # ExpenseService, ReportService (business logic)
│       │   ├── controller/       # REST controllers (Expenses, Categories, Reports)
│       │   ├── dto/              # Request/response DTOs
│       │   ├── exception/        # Global exception handling
│       │   └── config/           # CORS configuration
│       └── resources/
│           ├── application.properties
│           └── data.sql          # Sample seed data
└── frontend/                     # Plain HTML/CSS/JS dashboard
    ├── index.html
    ├── css/style.css
    └── js/app.js
```

## 2. Features

- Add / view / update / delete daily expenses, each tagged with a category
- Filter expenses by category
- **Monthly report**: total spent, transaction count, category-wise breakup, full transaction list
- **Yearly report**: total spent, month-by-month breakup, category-wise breakup
- Clean REST API, documented with Postman
- Input validation + centralized error handling (proper HTTP status codes and JSON error bodies)
- 

**Sample POST body:**
json
{
  "title": "Grocery shopping",
  "amount": 1450.00,
  "date": "2026-07-05",
  "notes": "Weekly groceries",
  "categoryName": "Food"
}

### Categories

| Method | Endpoint       | Description          |
|--------|----------------|------------------------|
| GET    | `/categories`  | Get all categories     |
| POST   | `/categories`  | Create a new category  |

### Reports

| Method | Endpoint                                   | Description                                     |
|--------|---------------------------------------------|--------------------------------------------------|
| GET    | `/reports/monthly?year=2026&month=1`        | Monthly report: total, category breakup, entries |
| GET    | `/reports/yearly?year=2026`                 | Yearly report: total, month & category breakup   |

**Sample monthly report response:**
json
{
  "year": 2026,
  "month": 1,
  "totalAmount": 7069.00,
  "totalTransactions": 5,
  "categoryWiseTotal": { "Food": 1450.00, "Travel": 220.00, "Bills": 1800.00, "Entertainment": 600.00, "Shopping": 2999.00 },
  "expenses": [ { "id": 1, "title": "Grocery shopping", "amount": 1450.00, "date": "2026-01-05", "notes": "Weekly groceries", "categoryName": "Food" } ]
}





