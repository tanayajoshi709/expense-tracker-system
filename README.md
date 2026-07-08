# ExpenseTracker System

A full-stack expense tracking application that lets a user log daily expenses and automatically
generates **monthly** and **yearly** expense reports (totals, category-wise breakup, transaction lists).
Built as a REST API backend with a lightweight web dashboard on top.

**Tech stack:** Java 17 · Spring Boot 3 · Spring Data JPA · H2 / MySQL · REST API · Swagger/OpenAPI · HTML · CSS · JavaScript · Chart.js

---

## 1. Project structure

```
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
- Clean REST API, documented with Swagger/OpenAPI
- Input validation + centralized error handling (proper HTTP status codes and JSON error bodies)
- Dashboard UI with charts (Chart.js) for category and month-wise visualization
- Runs out of the box with an in-memory H2 database (with sample data) — no DB installation needed;
  MySQL configuration included for a "production-like" setup

## 3. Running the backend

**Requirements:** JDK 17+, Maven 3.6+

```bash
cd backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**.

- Swagger UI (interactive API docs): http://localhost:8080/swagger-ui.html
- H2 database console: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:expensetrackerdb`, user: `sa`, password: *(empty)*

Sample data (5 categories, 12 expenses across 3 months) is loaded automatically on startup via `data.sql`.

### Switching to MySQL

1. Create a database: `CREATE DATABASE expense_tracker_db;`
2. In `application.properties`, comment out the H2 block and uncomment the MySQL block, updating the
   username/password.
3. Run `mvn spring-boot:run` again.

## 4. Running the frontend

The frontend is plain static HTML/CSS/JS — no build step required.

```bash
cd frontend
python3 -m http.server 5500
# then open http://localhost:5500 in your browser
```

(Or just open `index.html` directly in a browser — it talks to the backend at `http://localhost:8080/api`.)

Make sure the backend is running first — the dashboard has a small status dot in the sidebar that turns
green once it can reach the API.

## 5. REST API reference

Base URL: `http://localhost:8080/api`

### Expenses

| Method | Endpoint                          | Description                     |
|--------|------------------------------------|----------------------------------|
| GET    | `/expenses`                       | Get all expenses                |
| GET    | `/expenses/{id}`                  | Get a single expense             |
| GET    | `/expenses/category/{name}`       | Get expenses by category         |
| POST   | `/expenses`                       | Create a new expense             |
| PUT    | `/expenses/{id}`                  | Update an expense                |
| DELETE | `/expenses/{id}`                  | Delete an expense                |

**Sample POST body:**
```json
{
  "title": "Grocery shopping",
  "amount": 1450.00,
  "date": "2026-07-05",
  "notes": "Weekly groceries",
  "categoryName": "Food"
}
```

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
```json
{
  "year": 2026,
  "month": 1,
  "totalAmount": 7069.00,
  "totalTransactions": 5,
  "categoryWiseTotal": { "Food": 1450.00, "Travel": 220.00, "Bills": 1800.00, "Entertainment": 600.00, "Shopping": 2999.00 },
  "expenses": [ { "id": 1, "title": "Grocery shopping", "amount": 1450.00, "date": "2026-01-05", "notes": "Weekly groceries", "categoryName": "Food" } ]
}
```

### Quick test with curl

```bash
curl http://localhost:8080/api/expenses
curl http://localhost:8080/api/reports/monthly?year=2026&month=1
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Coffee","amount":150,"date":"2026-07-06","categoryName":"Food"}'
```

## 6. Putting this on GitHub

```bash
cd ExpenseTracker
git init
git add .
git commit -m "Initial commit: ExpenseTracker System - Spring Boot REST API + dashboard"
git branch -M main
git remote add origin https://github.com/<your-username>/expense-tracker-system.git
git push -u origin main
```

Consider adding a couple of screenshots of the dashboard/reports to the top of this README before pushing —
GitHub repos with visuals get noticed more in interviews.

## 7. Suggested resume bullet points

> **ExpenseTracker System** — Java, Spring Boot, Spring Data JPA, REST API, MySQL/H2, HTML/CSS/JavaScript
> - Built a full-stack expense management system with a Spring Boot REST API supporting CRUD operations on
>   expenses and categories, backed by Spring Data JPA and MySQL.
> - Designed and implemented endpoints to auto-generate **monthly and yearly expense reports** with
>   category-wise and month-wise breakdowns using aggregation logic in the service layer.
> - Documented the API with Swagger/OpenAPI and implemented centralized exception handling with proper
>   HTTP status codes and validation.
> - Built a responsive dashboard (HTML/CSS/JS + Chart.js) consuming the REST API to visualize spending
>   trends via interactive charts.

Feel free to tailor the wording to whatever you actually did during your internship (e.g., if you didn't
personally set up Swagger or MySQL, adjust accordingly) — an interviewer may ask you to explain any line
on your resume in detail, so make sure you can walk through the code confidently.
