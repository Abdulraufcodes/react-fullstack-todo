# MERN Todo Application

A full-stack Todo application built using the MERN stack with secure JWT authentication. Users can create an account, log in, and manage their own personal todo list. Every user's data is isolated and protected through authentication middleware.

---

## Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Public Routes
- Logout Functionality
- User-specific authorization

### Todo Management

- Create Todo
- Read Todos
- Update Todo
- Delete Todo
- Mark Todo as Complete
- User-specific Todo Storage

### Frontend

- React
- React Router
- React Hook Form
- Responsive Authentication Pages
- Client-side Validation
- Server-side Error Handling

### Backend

- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Authentication Middleware
- RESTful API

---

# Tech Stack

## Frontend

- React
- React Router DOM
- React Hook Form
- Tailwind CSS
- Fetch API

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- dotenv

---

# Project Structure

```
Todo-App
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── utils
│   │   ├── router.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── config
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# Authentication Flow

```
Register
      │
      ▼
Password Hashing
      │
      ▼
MongoDB
      │
      ▼
Login
      │
      ▼
JWT Generated
      │
      ▼
Token Stored in Local Storage
      │
      ▼
Protected Routes
      │
      ▼
Authenticated API Requests
```

---

# Todo Flow

```
User Login
      │
      ▼
JWT Stored
      │
      ▼
Frontend sends Authorization Header
      │
      ▼
Authentication Middleware
      │
      ▼
JWT Verification
      │
      ▼
Extract User ID
      │
      ▼
CRUD Operations
      │
      ▼
Only Logged-in User's Todos
```

---

# Security Features

- Passwords are hashed using bcrypt before being stored.
- JWT is used for stateless authentication.
- Authentication middleware protects private routes.
- Every CRUD operation is authorized using the authenticated user's ID.
- Users cannot access another user's todos.

---

# API Endpoints

## Authentication

### Register

```
POST /auth/register
```

### Login

```
POST /auth/login
```

---

## Todos

### Get Todos

```
GET /todos
```

### Create Todo

```
POST /todos
```

### Update Todo

```
PATCH /todos/:id
```

### Delete Todo

```
DELETE /todos/:id
```

---

# Environment Variables

Server

```
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```


---

# Installation

## Clone Repository

```bash
git clone https://github.com/Abdulraufcodes/react-fullstack-todo.git
```

---

## Install Frontend

```bash
cd client

npm install
```

---

## Install Backend

```bash
cd server

npm install
```

---

## Start Backend

```bash
npm run dev
```

---

## Start Frontend

```bash
npm run dev
```

---



---

# Screenshots

## Register

<p align="center">
  <img src="assets/register.png" width="800"/>
</p>

## Login

<p align="center">
  <img src="assets/login.png" width="800"/>
</p>

## Todo Dashboard

<p align="center">
  <img src="assets/dashboard.png" width="800"/>
</p>

---

# Learning Outcomes

This project helped me understand:

- React Component Architecture
- React Router
- Nested Routing
- Protected Routes
- Public Routes
- React Hook Form
- JWT Authentication
- Express Middleware
- MongoDB Relationships
- REST API Design
- Authentication & Authorization
- CRUD Operations
- Client-Server Communication
- Error Handling
- Git & GitHub Workflow

---

# Author

**Shaikh Abdulrauf AbdulMunaf**

B.Tech Computer Science & Engineering

Built as part of my MERN Stack learning journey.