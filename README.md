# 🏢 EmpTrack — Employee Management System

A full-stack DBMS project built with **React + Vite** (frontend), **Node.js + Express** (backend), and **MySQL** (database).

---

## 📁 Project Structure

```
emp-mgmt/
├── backend/
│   ├── config/
│   │   └── db.js                  # MySQL connection pool
│   ├── controllers/
│   │   └── employeeController.js  # Business logic for all routes
│   ├── models/
│   │   └── employeeModel.js       # Raw SQL queries (CRUD)
│   ├── routes/
│   │   └── employeeRoutes.js      # Express route definitions
│   ├── .env                       # Environment variables
│   ├── package.json
│   └── server.js                  # App entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx   # Add / Edit form
│   │   │   ├── EmployeeTable.jsx  # Data table with Edit/Delete
│   │   │   ├── SearchBar.jsx      # Live search input
│   │   │   └── Toast.jsx          # Success/Error notifications
│   │   ├── services/
│   │   │   └── api.js             # Axios API calls
│   │   ├── App.jsx                # Root component + state management
│   │   ├── App.css                # All styles
│   │   └── main.jsx               # React DOM render
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── setup.sql                       # Database + table creation script
└── README.md
```

---

## ⚙️ Prerequisites

- Node.js v18+
- MySQL 8.0+
- npm

---

## 🚀 Setup Instructions

### Step 1 — Set up the database

Open MySQL Workbench or any MySQL client and run:

```sql
-- Copy and paste the entire contents of setup.sql
```

Or via terminal:
```bash
mysql -u root -p < setup.sql
```

---

### Step 2 — Configure the backend

```bash
cd backend
```

Edit `.env` and fill in your MySQL credentials:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=emp_mgmt
```

Install dependencies and start:
```bash
npm install
npm run dev      # Development (with nodemon auto-restart)
# or
npm start        # Production
```

Server runs at: **http://localhost:5000**

---

### Step 3 — Start the frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at: **http://localhost:5173**

---

## 🌐 REST API Reference

| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| GET    | `/api/employees`            | Fetch all employees      |
| GET    | `/api/employees?search=xyz` | Search by name/dept      |
| GET    | `/api/employees/:id`        | Fetch single employee    |
| POST   | `/api/employees`            | Add new employee         |
| PUT    | `/api/employees/:id`        | Update employee          |
| DELETE | `/api/employees/:id`        | Delete employee          |

### Example POST body
```json
{
  "name": "Rohan Verma",
  "email": "rohan@company.com",
  "department": "Engineering",
  "salary": 90000
}
```

### Example Response
```json
{
  "success": true,
  "message": "Employee added successfully",
  "data": {
    "id": 6,
    "name": "Rohan Verma",
    "email": "rohan@company.com",
    "department": "Engineering",
    "salary": "90000.00",
    "created_at": "2025-01-01T10:00:00.000Z"
  }
}
```

---

## ✅ Features

- ✅ Add employee with form validation
- ✅ View all employees in sortable table
- ✅ Edit employee details inline
- ✅ Delete with confirmation dialog
- ✅ Live search by name or department
- ✅ Success/error toast notifications
- ✅ Duplicate email prevention (DB constraint)
- ✅ Responsive mobile-friendly UI
- ✅ Dark theme, professional design

---

## 🛠️ Tech Stack

| Layer    | Technology            |
|----------|-----------------------|
| Frontend | React 18 + Vite       |
| Styling  | Pure CSS (dark theme) |
| HTTP     | Axios                 |
| Backend  | Node.js + Express     |
| Database | MySQL 8 (mysql2)      |
| ORM      | Raw SQL (no ORM)      |

---

## 🐛 Troubleshooting

**"MySQL connection failed"** → Check `.env` credentials match your MySQL setup.

**"CORS error"** → Make sure backend is running on port 5000 and frontend on 5173.

**"Email already exists"** → Each employee must have a unique email address.
