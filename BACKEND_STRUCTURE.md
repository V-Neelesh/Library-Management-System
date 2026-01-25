# Backend File Structure Documentation

## Overview

This document outlines the backend architecture of the Library Management System. The project follows a layered architecture pattern with clear separation of concerns.

## Directory Structure

```
src/
├── models/                 # Data models and interfaces
│   ├── User.ts            # User authentication models
│   ├── Book.ts            # Book-related models
│   └── index.ts           # Models export barrel file
│
├── controllers/           # Request handlers
│   ├── AuthController.ts  # Authentication logic handlers
│   ├── BookController.ts  # Book operation handlers
│   └── index.ts          # Controllers export barrel file
│
├── services/              # Business logic layer
│   ├── AuthService.ts     # Authentication service
│   ├── BookService.ts     # Book operations service
│   └── index.ts          # Services export barrel file
│
├── routes/                # API endpoint definitions
│   ├── authRoutes.ts      # Authentication endpoints
│   ├── bookRoutes.ts      # Book management endpoints
│   └── index.ts          # Routes export barrel file
│
├── middleware/            # Express middleware
│   ├── auth.ts            # Authentication middleware
│   ├── errorHandler.ts    # Error handling middleware
│   └── index.ts          # Middleware export barrel file
│
├── utils/                 # Utility functions
│   ├── validators.ts      # Input validation helpers
│   ├── errorHandler.ts    # Custom error classes
│   └── index.ts          # Utils export barrel file
│
├── config/                # Configuration settings
│   ├── config.ts          # Application configuration
│   └── index.ts          # Config export barrel file
│
├── app.ts                 # Express app setup
└── server.ts              # Server entry point
```

## Layer Descriptions

### 1. **Models Layer** (`src/models/`)
- Defines TypeScript interfaces for data structures
- Contains data constants (predefined users, books, etc.)
- Exports: `User`, `Book`, `IssuedBook`, `ReturnedBook`

### 2. **Controllers Layer** (`src/controllers/`)
- Handles incoming HTTP requests
- Calls appropriate service methods
- Formats and returns responses
- Classes: `AuthController`, `BookController`

### 3. **Services Layer** (`src/services/`)
- Contains business logic
- Independent from HTTP layer
- Performs validation and data manipulation
- Services: `AuthService`, `BookService`

### 4. **Routes Layer** (`src/routes/`)
- Defines API endpoints
- Maps HTTP requests to controllers
- Applies route-specific middleware
- Routers: `authRouter`, `bookRouter`

### 5. **Middleware Layer** (`src/middleware/`)
- Authentication and authorization
- Error handling
- CORS configuration
- Request/response processing

### 6. **Utils Layer** (`src/utils/`)
- Helper functions (validators, error handlers)
- Reusable utility classes
- Error definitions

### 7. **Configuration** (`src/config/`)
- Environment variables
- Application settings
- Server configuration

## API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login with credentials |
| GET | `/api/auth/verify` | Verify authentication token |

### Book Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:book_id` | Get specific book |
| POST | `/api/books/issue` | Issue a book to user |
| GET | `/api/books/issued/all` | Get all issued books |
| GET | `/api/books/issued/:user_id` | Get user's issued books |
| POST | `/api/books/return` | Return a book |
| GET | `/api/books/returned/all` | Get all returned books |
| GET | `/api/books/returned/:user_id` | Get user's returned books |

## Data Models

### User
```typescript
interface User {
    user_id: string;
    password: string;
}
```

### Book
```typescript
interface Book {
    book_id: string;
    book_title: string;
    author?: string;
    isbn?: string;
    category?: string;
}
```

### IssuedBook
```typescript
interface IssuedBook {
    user_id: string;
    book_id: string;
    book_title: string;
    issued_date: string;
    due_date: string;
}
```

### ReturnedBook
```typescript
interface ReturnedBook {
    user_id: string;
    book_id: string;
    book_title: string;
    issued_date: string;
    returned_date: string;
}
```

## Running the Server

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

The server will start at `http://localhost:3000` by default.

## Example Requests

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
    "user_id": "student",
    "password": "student123"
}
```

### Get All Books
```bash
GET /api/books
```

### Issue a Book
```bash
POST /api/books/issue
Content-Type: application/json

{
    "user_id": "student1",
    "book_id": "B001",
    "book_title": "TypeScript Handbook",
    "due_date": "2024-02-15"
}
```

### Return a Book
```bash
POST /api/books/return
Content-Type: application/json

{
    "user_id": "student1",
    "book_id": "B001"
}
```

## Error Handling

The application uses custom error classes defined in `src/utils/errorHandler.ts`:

- `AppError` - Base error class
- `NotFoundError` - 404 errors
- `UnauthorizedError` - 401 errors
- `BadRequestError` - 400 errors
- `ForbiddenError` - 403 errors

All errors are caught by the global error handler middleware and returned in a consistent format:

```json
{
    "status": "error",
    "statusCode": 400,
    "message": "Error description"
}
```

## Success Response Format

All successful responses follow this format:

```json
{
    "status": "success",
    "data": {},
    "message": "Optional message"
}
```

## Future Enhancements

1. **Database Integration** - Replace in-memory data with a real database
2. **JWT Authentication** - Implement JWT tokens instead of base64
3. **User Management** - Add user creation and role management
4. **Book Management** - Full CRUD operations for books
5. **Logging** - Add structured logging system
6. **Testing** - Unit and integration tests
7. **Validation** - Enhanced input validation with libraries like `joi` or `zod`
8. **Rate Limiting** - Implement rate limiting middleware
9. **Documentation** - Swagger/OpenAPI documentation

## Folder Import Convention

To maintain clean imports, use barrel files (index.ts) for exports:

```typescript
// ✅ Good
import { AuthService } from '../services';
import { AuthController } from '../controllers';

// ❌ Avoid
import { AuthService } from '../services/AuthService';
import { AuthController } from '../controllers/AuthController';
```

## Development Best Practices

1. **Services Handle Business Logic** - Keep controllers thin, put logic in services
2. **Validation First** - Validate inputs in services and middleware
3. **Error Consistency** - Always throw custom error classes
4. **Type Safety** - Use TypeScript strict mode for type safety
5. **Async/Await** - Use async handlers for all async operations
6. **Comments** - Document complex logic and API endpoints
