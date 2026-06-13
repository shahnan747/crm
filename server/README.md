# CRM Application using MERN Stack

## Project Overview

This project is a Customer Relationship Management (CRM) application developed using the MERN Stack:

- MongoDB
- Express.js
- React.js
- Node.js

The application allows users to register, login, and manage customer information through CRUD operations.

---

## Features

### User Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes

### Customer Management
- Add Customer
- View Customer List
- Update Customer Information
- Delete Customer

### Backend Features
- RESTful API
- MongoDB Database Integration
- Mongoose Schemas
- Middleware Authentication
- Error Handling
- Input Validation

### Frontend Features
- React Components
- React Router
- Tailwind CSS Styling
- Responsive User Interface
- API Integration using Axios
- Form Validation

---

## Technologies Used

### Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- cors

---

## Project Structure

```text
project-root/
│
├── client/
│   └── crm-frontend/
│       ├── src/
│       │   ├── pages/
│       │   │   ├── Register.jsx
│       │   │   ├── Login.jsx
│       │   │   └── Userdata.jsx
│       │   │
│       │   ├── App.jsx
│       │   └── main.jsx
│       │
│       └── package.json
│
├── server/
│   ├── controllers/
│   │   └── UserController.js
│   │
│   ├── models/
│   │   ├── UserModel.js
│   │   └── CustomerModel.js
│   │
│   ├── routes/
│   │   └── UserRoutes.js
│   │
│   ├── middleware/
│   │   └── Auth.js
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── app.js
│   └── package.json
│
├── .env
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Start Backend Server:

```bash
npm start
```

or

```bash
npx nodemon app.js
```

---

### Frontend Setup

```bash
cd client/crm-frontend
npm install
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

## API Endpoints

### Authentication

#### Register User

```http
POST /api/register
```

#### Login User

```http
POST /api/login
```

#### Get User Data

```http
GET /api/user
```

---

### Customer CRUD

#### Create Customer

```http
POST /api/customers
```

#### Get All Customers

```http
GET /api/customers
```

#### Update Customer

```http
PUT /api/customers/:id
```

#### Delete Customer

```http
DELETE /api/customers/:id
```

---

## Authentication

Protected routes require JWT Token.

Example:

```http
Authorization: Bearer <token>
```

---

## Screenshots

### Register Page
- User Registration Form

### Login Page
- User Login Form

### Customer Management Page
- Add Customer
- Update Customer
- Delete Customer
- View Customer List

---

## Future Enhancements

- Search Customers
- Pagination
- Profile Management
- Dashboard Analytics
- Customer Notes
- Export Data to Excel

---

## Author

Shahna

MERN Stack CRM Application