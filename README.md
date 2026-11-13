# Data Processing Backend

A high-volume data processing and analytics application built using **Node.js, Express.js, TypeScript, MongoDB, and React 19**.

The project focuses on efficient processing of large datasets, generating analytical insights using MongoDB aggregation pipelines, and implementing secure authentication and authorization for dashboard access.

## Tech Stack

### Backend
- **Node.js** – JavaScript runtime
- **Express.js** – REST API framework
- **TypeScript** – Static typing
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **tsx** – TypeScript development execution
- **Zod** – Request validation
- **bcrypt** – Password hashing
- **jsonwebtoken** – JWT authentication
- **cookie-parser** – Cookie handling
- **express-rate-limit** – API rate limiting

### Frontend
- **React 19** – UI library
- **TypeScript** – Static typing
- **Vite** – Frontend development and build tool
- **Tailwind CSS** – Styling
- **Axios** – HTTP client
- **React Router** – Client-side routing
- **Recharts** – Dashboard charts and visualizations
- **Lucide React** – Icons

## Features

### Data Processing and Analytics
- Customer, product, order, and payment data models.
- MongoDB document relationships using references.
- Data filtering, sorting, and pagination.
- Product categorization using categories and tags.
- MongoDB aggregation pipelines for analytics.
- Revenue analysis by product category.
- Monthly revenue analysis for the current year.
- Average Revenue Per Paying User (ARPU).
- Batch processing for large datasets.
- Configurable database seeding.
- Database indexes for query optimization.
- API execution-time monitoring.

### Authentication and Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based access authentication.
- Short-lived access tokens.
- Refresh-token-based session management.
- Refresh tokens stored in HTTP-only cookies.
- Refresh-token rotation to prevent reuse of old refresh tokens.
- Server-side session storage using MongoDB.
- Logout with session revocation.
- Protected frontend routes.
- Protected backend API endpoints.
- Role-based access control (RBAC) for Admin and User roles.
- Zod-based request validation.
- Rate limiting for registration and login endpoints.
- Automatic session restoration after browser refresh.
- Access tokens stored in frontend memory rather than localStorage or sessionStorage.

### Dashboard
- KPI cards for important business metrics.
- Monthly revenue visualization.
- Monthly orders visualization.
- Payment status visualization.
- Revenue breakdown by product category.
- Dashboard data fetched through the analytics API.

## Project Structure

```text
data-processing-backend/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   │
│   │   ├── controllers/
│   │   │   ├── analytics.controller.ts
│   │   │   └── auth.controller.ts
│   │   │
│   │   ├── enum/
│   │   │   └── models.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── authorize.middleware.ts
│   │   │   ├── rateLimit.middleware.ts
│   │   │   └── validateRequest.ts
│   │   │
│   │   ├── models/
│   │   │   ├── customer.model.ts
│   │   │   ├── order.model.ts
│   │   │   ├── payment.model.ts
│   │   │   ├── product.model.ts
│   │   │   ├── session.model.ts
│   │   │   └── user.model.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── analytics.routes.ts
│   │   │   └── auth.routes.ts
│   │   │
│   │   ├── scripts/
│   │   │   └── seed.ts
│   │   │
│   │   ├── services/
│   │   │   ├── analytics.service.ts
│   │   │   └── auth.service.ts
│   │   │
│   │   ├── utils/
│   │   │   └── bulkProcessor.ts
│   │   │
│   │   ├── validators/
│   │   │   ├── analytics.validator.ts
│   │   │   └── auth.validator.ts
│   │   │
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.ts
│   │   │
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── components/
│   │   │   │   │   └── ProtectedRoute.tsx
│   │   │   │   ├── context/
│   │   │   │   │   └── AuthContext.tsx
│   │   │   │   ├── pages/
│   │   │   │   │   ├── LoginPage.tsx
│   │   │   │   │   └── RegisterPage.tsx
│   │   │   │   ├── services/
│   │   │   │   │   └── auth.service.ts
│   │   │   │   ├── types/
│   │   │   │   │   └── auth.types.ts
│   │   │   │   └── utils/
│   │   │   │       └── tokenStore.ts
│   │   │   │
│   │   │   └── dashboard/
│   │   │       ├── components/
│   │   │       │   ├── DashboardPage.tsx
│   │   │       │   ├── KPICard.tsx
│   │   │       │   ├── MonthlyOrdersChart.tsx
│   │   │       │   ├── MonthlyRevenueChart.tsx
│   │   │       │   ├── PaymentStatusChart.tsx
│   │   │       │   └── RevenueByCategoryChart.tsx
│   │   │       ├── hooks/
│   │   │       │   └── useDashboard.ts
│   │   │       ├── services/
│   │   │       │   └── dashboard.service.ts
│   │   │       └── types/
│   │   │           └── dashboard.types.ts
│   │   │
│   │   ├── layouts/
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Topbar.tsx
│   │   │
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── package-lock.json
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Aryan-2508/data-processing-backend.git
```

### 2. Navigate to the Project Directory

```bash
cd data-processing-backend
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Backend Environment Variables

Create a `.env` file inside the `backend/` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRES_IN=15m

REFRESH_TOKEN_SECRET=your_refresh_token_secret
```

Replace the placeholder values with your actual configuration.

**Important:** Keep your `.env` file private. Never commit secrets or database credentials to GitHub.

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## Available Scripts

### Backend

Run these commands from the `backend/` directory.

| Command | Description |
|---|---|
| `npm install` | Installs backend dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Compiles TypeScript into JavaScript |
| `npm run seed` | Runs the database seeding script |

### Frontend

Run these commands from the `frontend/` directory.

| Command | Description |
|---|---|
| `npm install` | Installs frontend dependencies |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the production frontend |

## Running the Application

### Start the Backend

From the `backend/` directory:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Start the Frontend

From the `frontend/` directory:

```bash
npm run dev
```

The frontend development server runs at:

```text
http://localhost:5173
```

### Health Check

```http
GET /health
```

Example response:

```json
{
  "success": true,
  "message": "Data Processing Backend is running successfully"
}
```

## Authentication and Authorization

The application implements JWT-based authentication with refresh-token session management.

### Authentication Flow

1. A user registers with their name, email, and password.
2. The password is hashed using bcrypt before being stored in MongoDB.
3. The user logs in using their registered credentials.
4. The backend verifies the credentials and generates an access token and refresh token.
5. The access token is returned in the login response.
6. The refresh token is stored in an HTTP-only cookie.
7. The frontend keeps the access token in memory and sends it using the Authorization header.
8. When the access token expires, the frontend requests a new one using the refresh-token cookie.
9. The backend validates the refresh token and rotates it, issuing a new access token and refresh token.
10. On logout, the backend revokes the session and clears the refresh-token cookie.

### Token and Session Strategy

| Token | Purpose | Storage |
|---|---|---|
| Access Token | Authenticates API requests | Frontend memory |
| Refresh Token | Restores and renews authentication | HTTP-only cookie |
| Refresh Token Hash | Validates the active session | MongoDB |

- Access tokens have a short lifetime of 15 minutes.
- Refresh tokens have a lifetime of 7 days.
- Refresh tokens are stored as SHA-256 hashes in the database.
- Refresh-token rotation invalidates the previous refresh token.
- Logout revokes the associated session.

### Role-Based Access Control

The application supports two roles:

| Role | Permissions |
|---|---|
| Admin | Access to dashboard and admin-restricted endpoints |
| User | Access to dashboard and permitted user endpoints |

Authorization is enforced on the backend using middleware. Frontend route protection improves navigation and user experience but does not replace backend authorization.

### Authentication API Endpoints

Base URL:

```text
http://localhost:5000/api/auth
```

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/register` | Registers a new user | Public |
| POST | `/login` | Authenticates a user | Public |
| POST | `/refresh` | Renews authentication tokens | Refresh cookie |
| POST | `/logout` | Revokes the active session | Refresh cookie |
| GET | `/me` | Returns authenticated user details | Authenticated |
| GET | `/admin` | Admin-restricted endpoint | Admin |

### Security Measures

- Passwords are never stored in plaintext.
- Password hashing is implemented using bcrypt.
- JWT access tokens are verified by backend authentication middleware.
- Refresh tokens are protected using HTTP-only cookies.
- Refresh-token hashes are stored in MongoDB.
- Refresh-token rotation prevents reuse of previously rotated tokens.
- Zod validates incoming authentication requests.
- Strict request schemas reject unexpected fields such as client-supplied role assignments during registration.
- Login and registration endpoints use rate limiting.
- Generic authentication errors avoid revealing whether an email address exists.
- Role-based authorization is enforced server-side.

## Database Seeding

The project includes a standalone seed script for generating sample database records.

Run the following command from the `backend/` directory:

```bash
npm run seed
```

The seed script generates sample records for:

- Customers
- Products
- Orders
- Payments

### Seeding Features

- Batch-based insertion for handling large datasets.
- Configurable record generation.
- Sample data with different categories, tags, and statuses.
- Progress logging during insertion.
- Error handling during data generation.

**Note:** Configure the seed script according to the required dataset size before running it. Review any database-clearing option carefully before use.

## Analytics Dashboard API

The project provides a single analytics endpoint that returns multiple analytical metrics in one response.

### Get Analytics Dashboard

```http
GET /api/analytics/dashboard
```

**Base URL:**

```text
http://localhost:5000
```

**Complete URL:**

```text
http://localhost:5000/api/analytics/dashboard
```

This endpoint is protected and requires a valid access token.

### Dashboard Metrics

| Metric | Description |
|---|---|
| Total Customers | Total number of customers |
| Total Products | Total number of products |
| Total Orders | Total number of orders |
| Pending Orders | Number of orders awaiting processing |
| Successful Payments | Total successful payment count |
| Total Revenue | Revenue generated from successful payments |
| Total Paying Users | Number of unique customers who made successful payments |
| Average Revenue Per User | Average revenue per paying user |
| Revenue by Category | Revenue grouped by product category |
| Monthly Revenue | Revenue grouped by month for the current year |

### Example Response

```json
{
  "success": true,
  "data": {
    "totalCustomers": 10000,
    "totalProducts": 1000,
    "totalOrders": 50000,
    "pendingOrders": 10000,
    "successfulPayments": 12500,
    "totalRevenue": 39993004,
    "totalPayingUsers": 2500,
    "averageRevenuePerUser": 15997.2,
    "revenueByCategory": [
      {
        "category": "Home",
        "totalRevenue": 8046718
      },
      {
        "category": "Accessories",
        "totalRevenue": 8031314
      }
    ],
    "monthlyRevenue": []
  },
  "executionTime": "..."
}
```

*The values above are illustrative. Actual results depend on the records in your database.*

## Data Processing and Optimization

### Batch Processing

The project uses batch processing to avoid loading large datasets into memory at once.

Records are divided into smaller batches and processed sequentially to improve memory efficiency.

### Aggregation Pipelines

MongoDB aggregation pipelines are used for:

- Filtering successful payments.
- Joining related collections.
- Grouping records by categories and dates.
- Calculating revenue metrics.
- Generating analytical reports.

### Database Indexing

Indexes are defined on frequently queried fields to improve query performance.

Examples include:

- Customer city and active status.
- Product category and creation date.
- Product tags.
- Order customer and status.
- Payment order and status.

### Pagination

Pagination helps retrieve large datasets in smaller portions instead of returning all records in a single response.

## Error Handling

The backend uses centralized error-handling middleware to provide consistent API error responses and manage application errors.

## Building the Project

### Backend

From the `backend/` directory:

```bash
npm run build
```

The compiled JavaScript output is generated in the backend `dist/` directory.

### Frontend

From the `frontend/` directory:

```bash
npm run build
```

The production frontend build is generated in the frontend `dist/` directory.

## Author

**Aryan Rana**

GitHub: https://github.com/Aryan-2508

Repository: https://github.com/Aryan-2508/data-processing-backend
