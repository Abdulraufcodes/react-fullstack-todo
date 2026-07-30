# Todo API Documentation

## Base URL

```
http://localhost:3000
```

---

# Authentication

## Register User

### Endpoint

```http
POST /register
```

### Headers

```http
Content-Type: application/json
```

### Request Body

```json
{
    "name": "John Doe",
    "email": "john@gmail.com",
    "password": "123456"
}
```

### Success Response

```json
{
    "message": "User registered successfully",
    "token": "<JWT_TOKEN>"
}
```

---

## Login User

### Endpoint

```http
POST /login
```

### Headers

```http
Content-Type: application/json
```

### Request Body

```json
{
    "email": "john@gmail.com",
    "password": "123456"
}
```

### Success Response

```json
{
    "message": "Login successful",
    "token": "<JWT_TOKEN>"
}
```

---

# Todo APIs

> **All Todo routes require authentication.**

Include the JWT token in every request.

### Authorization Header

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## Create Todo

### Endpoint

```http
POST /todos
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Request Body

```json
{
    "desc": "Learn JWT Authentication"
}
```

### Success Response

```json
{
    "message": "Todo inserted successfully"
}
```

---

## Get All Todos

### Endpoint

```http
GET /todos
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Request Body

None

### Success Response

```json
[
    {
        "_id": "...",
        "desc": "Learn JWT",
        "isCompleted": false,
        "user": "...",
        "createdAt": "...",
        "updatedAt": "..."
    }
]
```

---

## Update Todo

### Endpoint

```http
PATCH /todos/:id
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Request Body

Any one or both fields may be sent.

```json
{
    "desc": "Updated Todo"
}
```

or

```json
{
    "isCompleted": true
}
```

or

```json
{
    "desc": "Updated Todo",
    "isCompleted": true
}
```

### Success Response

```json
{
    "message": "Todo updated successfully"
}
```

---

## Delete Todo

### Endpoint

```http
DELETE /todos/:id
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Request Body

None

### Success Response

```json
{
    "message": "Todo deleted successfully"
}
```

---

# Common Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 201 | Resource Created |
| 400 | Bad Request |
| 401 | Unauthorized (Invalid/Missing JWT) |
| 404 | Resource Not Found |
| 500 | Internal Server Error |

---

# Express Request Cheat Sheet

## Request Parameters

```js
req.params.id
```

Used for routes like:

```http
PATCH /todos/:id
DELETE /todos/:id
```

---

## Request Body

```js
req.body
```

Example

```json
{
    "desc": "Learn Express"
}
```

Access

```js
req.body.desc
req.body.isCompleted
```

---

## Request Headers

Authorization Header

```http
Authorization: Bearer <JWT_TOKEN>
```

Access

```js
req.headers.authorization
```

---

## Logged In User

Inside `authMiddleware`

```js
const decoded = jwt.verify(token, process.env.JWT_SECRET);

req.user = decoded;
```

If JWT payload is

```json
{
    "userId": "687abc123"
}
```

Then

```js
req.user
```

is

```json
{
    "userId": "687abc123"
}
```

Access the logged-in user's ID

```js
req.user.userId
```

---

# Request Flow

```
Frontend
      │
      │ HTTP Request
      ▼
Express Route
      │
      ▼
authMiddleware
      │
      ▼
JWT Verify
      │
      ▼
req.user = decoded
      │
      ▼
Route Handler
      │
      ▼
MongoDB
      │
      ▼
Response
```

---

# Typical Fetch Requests

## GET

```js
fetch("/todos", {
    headers: {
        Authorization: `Bearer ${token}`
    }
})
```

---

## POST

```js
fetch("/todos", {
    method: "POST",
    headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        desc: "Learn React"
    })
})
```

---

## PATCH

```js
fetch(`/todos/${id}`, {
    method: "PATCH",
    headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        isCompleted: true
    })
})
```

---

## DELETE

```js
fetch(`/todos/${id}`, {
    method: "DELETE",
    headers: {
        Authorization: `Bearer ${token}`
    }
})
```

---

# Development Checklist

- [x] Register User
- [x] Login User
- [x] Password Hashing
- [x] JWT Authentication
- [x] Auth Middleware
- [x] Create Todo
- [x] Get Todos
- [x] Update Todo
- [ ] Delete Todo
- [ ] React Frontend
- [ ] Deploy