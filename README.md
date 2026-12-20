# Expense Tracker

A full-stack personal finance application built using the MERN stack that helps users track daily expenses, manage budgets, and visualize spending patterns through an interactive dashboard.

The application supports JWT-based authentication, user-specific data access, and cloud-based data storage using MongoDB Atlas.

## Features

- User registration and login
- JWT-based authentication and authorization
- Password hashing using bcrypt
- Add, edit, and delete expenses
- Category-wise expense tracking
- Monthly expense filtering
- Editable budget
- Remaining budget calculation
- Budget utilization progress bar
- Interactive expense distribution charts
- Session management and logout
- Responsive user interface
- Centralized API error handling

## Live Demo

[Launch Expense Tracker](https://sumitraj-expense.vercel.app)

> The backend is hosted on Render's free tier.
> The first request after inactivity may take
> 50 seconds or longer due to cold start.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tooling |
| Tailwind CSS | UI styling |
| Recharts | Data visualization |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling and validation |
| JWT | Authentication |
| bcrypt | Password hashing |
| Git & GitHub | Version control |

## Application Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[API Service Layer]
    C --> D[Express REST API]
    D --> E[Authentication Middleware]
    E --> F[Protected Controllers]
    D --> G[Authentication Controller]
    F --> H[Mongoose Models]
    G --> H
    H --> I[(MongoDB Atlas)]
```

## Project Structure

```text
expense-tracker/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── budgetController.js
│   │   └── expenseController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Expense.js
│   │   └── Budget.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── budgetRoutes.js
│   │   └── expenseRoutes.js
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthPage.jsx
│   │   │   ├── BudgetSummary.jsx
│   │   │   ├── CategorySummary.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   ├── ExpenseHistory.jsx
│   │   │   └── Header.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── budgetService.js
│   │   │   └── expenseService.js
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Database Design

The application uses three primary collections.

| Collection | Description |
|---|---|
| Users | Account details and hashed passwords |
| Expenses | Individual expenses linked to users |
| Budgets | User-specific budget information |

```mermaid
erDiagram
    USER ||--o{ EXPENSE : records
    USER ||--o| BUDGET : manages

    USER {
        ObjectId _id
        string name
        string email
        string password
    }

    EXPENSE {
        ObjectId _id
        ObjectId user
        string name
        number amount
        string category
        date date
    }

    BUDGET {
        ObjectId _id
        ObjectId user
        number amount
    }
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user and issue JWT |

### Expense Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Fetch authenticated user's expenses |
| POST | `/api/expenses` | Create an expense |
| PATCH | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

### Budget Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/budget` | Retrieve user's budget |
| PATCH | `/api/budget` | Update user's budget |

Protected endpoints require an authorization header.

```http
Authorization: Bearer <JWT_TOKEN>
```

## Installation and Setup

### Prerequisites

- Node.js 22
- npm
- MongoDB Atlas or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Sumit-Raj1809/expense-tracker.git
cd expense-tracker
```

### 2. Install backend dependencies

```bash
cd backend
npm ci
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory.

```env
PORT=9000
MONGO_URI=mongodb://127.0.0.1:27017/expenseTracker
JWT_SECRET=replace_with_a_strong_random_secret
```

For MongoDB Atlas, replace the local MongoDB URI with your own connection string.

Generate a random JWT secret using Node.js.

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Keep environment files and credentials out of version control.

### 4. Start the backend

```bash
node --watch server.js
```

Backend URL — http://localhost:9000

### 5. Install and start the frontend

Open another terminal from the project root.

```bash
cd frontend
npm ci
npm run dev
```

Frontend URL — http://localhost:5173

The frontend defaults to the local backend API. To use a different backend, configure `frontend/.env`.

```env
VITE_API_URL=http://localhost:9000/api
```

## Authentication and Authorization

1. Users register with their name, email, and password.
2. The backend hashes passwords before storing them.
3. Successful login generates a JSON Web Token.
4. React Context manages the authenticated user state.
5. The frontend stores session information in sessionStorage.
6. Protected API requests include the JWT in the authorization header.
7. Backend middleware verifies the token.
8. Database queries restrict access to the authenticated user's records.

## Error Handling

| HTTP Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request or validation failure |
| 401 | Missing, invalid, or expired authentication token |
| 404 | Resource not found or unavailable to the user |
| 500 | Internal server error |

## Future Improvements

- CSV and PDF expense reports
- Recurring expense management
- Savings goals
- Budget threshold notifications
- Dark mode
- Progressive Web App support

## Author

**Sumit Raj**

B.Tech — Computer Science and Engineering  
Netaji Subhash Engineering College, Kolkata

[GitHub Profile](https://github.com/Sumit-Raj1809)s