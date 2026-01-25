# Frontend & Backend Integration Guide

## Overview
This guide explains how to connect your frontend with the backend API and MySQL database.

---

## Part 1: Backend Setup

### Step 1: Install Dependencies
```bash
npm install
```

This installs:
- `express` - Web framework
- `mysql2` - MySQL connection library
- `dotenv` - Environment variable management

### Step 2: Configure Database Connection
Update your `.env` file with MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=n@ni8888
DB_NAME=library_db
DB_PORT=3306
```

### Step 3: Start Backend Server
```bash
npm run dev
```

Server will start at: `http://localhost:3000`

---

## Part 2: Frontend API Integration

### Using APIClient in Frontend

#### **1. Login Example**
```typescript
import APIClient from './api/APIClient';

async function handleLogin() {
    try {
        const response = await APIClient.login('student1', 'pass123');
        console.log('Login successful:', response.data);
        // Token is automatically saved
    } catch (error) {
        console.error('Login failed:', error);
    }
}
```

#### **2. Get All Books**
```typescript
async function loadBooks() {
    try {
        const response = await APIClient.getAllBooks();
        console.log('Books:', response.data);
    } catch (error) {
        console.error('Failed to load books:', error);
    }
}
```

#### **3. Issue a Book**
```typescript
async function issueBook() {
    try {
        const response = await APIClient.issueBook(
            'student1',
            'B001',
            'TypeScript Handbook',
            '2024-02-15'
        );
        console.log('Book issued:', response.data);
    } catch (error) {
        console.error('Failed to issue book:', error);
    }
}
```

#### **4. Return a Book**
```typescript
async function returnBook() {
    try {
        const response = await APIClient.returnBook('student1', 'B001');
        console.log('Book returned:', response.data);
    } catch (error) {
        console.error('Failed to return book:', error);
    }
}
```

#### **5. Get User Issued Books**
```typescript
async function getUserBooks() {
    try {
        const response = await APIClient.getUserIssuedBooks('student1');
        console.log('User issued books:', response.data);
    } catch (error) {
        console.error('Failed to load user books:', error);
    }
}
```

---

## Part 3: API Endpoints Reference

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/verify` | Verify token |

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:book_id` | Get book by ID |
| POST | `/api/books/issue` | Issue a book |
| GET | `/api/books/issued/all` | Get all issued books |
| GET | `/api/books/issued/:user_id` | Get user's issued books |
| POST | `/api/books/return` | Return a book |
| GET | `/api/books/returned/all` | Get all returned books |
| GET | `/api/books/returned/:user_id` | Get user's returned books |

---

## Part 4: Response Format

### Success Response
```json
{
    "status": "success",
    "message": "Operation completed",
    "data": {
        "user_id": "student1",
        "token": "c3R1ZGVudDE="
    }
}
```

### Error Response
```json
{
    "status": "error",
    "statusCode": 400,
    "message": "Invalid credentials"
}
```

---

## Part 5: Authentication Flow

### Login Process
1. User enters credentials
2. Frontend calls `APIClient.login(user_id, password)`
3. Backend verifies credentials in MySQL database
4. Backend returns JWT token
5. Token stored in localStorage
6. Token automatically included in subsequent requests

### Example Login Form
```typescript
// HTML
<form id="loginForm">
    <input id="userId" type="text" placeholder="User ID" />
    <input id="password" type="password" placeholder="Password" />
    <button type="submit">Login</button>
</form>

// TypeScript
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const userId = (document.getElementById('userId') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;
    
    try {
        const response = await APIClient.login(userId, password);
        alert('Login successful! Token: ' + APIClient.getToken());
        // Redirect to dashboard
    } catch (error) {
        alert('Login failed: ' + (error as Error).message);
    }
});
```

---

## Part 6: Middleware & Error Handling

### Authentication Middleware
All protected endpoints require a valid token in the Authorization header:
```
Authorization: Bearer <token>
```

### Error Handling
The APIClient automatically handles errors:
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error

---

## Part 7: Data Flow Diagram

```
┌─────────────┐
│   Frontend  │
│    (HTML)   │
└──────┬──────┘
       │
       │ HTTP Requests
       │ (APIClient)
       ▼
┌─────────────────────────────────────┐
│   Backend (Node.js + Express)      │
├─────────────────────────────────────┤
│ • Routes                             │
│ • Controllers                        │
│ • Middleware (Auth, ErrorHandler)   │
└──────┬──────────────────────────────┘
       │
       │ Database Queries
       │ (mysql2 pool)
       ▼
┌─────────────────────────────────────┐
│  MySQL Database (library_db)        │
├─────────────────────────────────────┤
│ • users                              │
│ • books                              │
│ • issued_books                       │
│ • returned_books                     │
└─────────────────────────────────────┘
```

---

## Part 8: Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS Error | Add frontend URL to CORS_ORIGIN in .env |
| Database Connection Error | Check MySQL is running and credentials in .env |
| Token Invalid | Clear localStorage and login again |
| 404 Not Found | Verify API endpoint path matches in APIClient |
| Async Errors | Ensure using `await` with async functions |

---

## Part 9: Testing API Endpoints

### Using Postman or cURL

#### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"user_id":"student1","password":"pass123"}'
```

#### Get All Books
```bash
curl -X GET http://localhost:3000/api/books
```

#### Issue a Book
```bash
curl -X POST http://localhost:3000/api/books/issue \
  -H "Content-Type: application/json" \
  -d '{
    "user_id":"student1",
    "book_id":"B001",
    "book_title":"TypeScript Handbook",
    "due_date":"2024-02-15"
  }'
```

---

## Part 10: Production Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
DB_HOST=your-production-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=library_db
CORS_ORIGIN=https://yourdomain.com
```

---

## Summary

✅ Backend connected to MySQL database  
✅ API endpoints ready to use  
✅ Frontend APIClient for easy integration  
✅ Authentication with token management  
✅ Error handling on both frontend and backend  
✅ CORS configured for frontend requests

**You're ready to integrate!** 🎉
