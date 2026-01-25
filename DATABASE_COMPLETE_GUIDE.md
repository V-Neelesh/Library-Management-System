# Library Management System - Database Setup Prompt

## Overview
This document provides a complete guide on how the Library Management System database is structured, created, and populated with data.

---

## Part 1: Database Creation Process

### Step 1: Create Database
```sql
CREATE DATABASE IF NOT EXISTS library_db;
USE library_db;
```
- Creates a new MySQL database named `library_db`
- The `IF NOT EXISTS` clause prevents errors if database already exists
- `USE library_db;` selects the database for subsequent operations

### Step 2: Create Tables
Four main tables are created with proper relationships and constraints:

---

## Part 2: Database Structure

### Table 1: `users`
**Purpose**: Store user authentication and profile information

```sql
CREATE TABLE users (
    user_id VARCHAR(50) PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'student') DEFAULT 'student',
    full_name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Columns**:
- `user_id` - Unique identifier (PRIMARY KEY)
- `password` - User password
- `role` - User type (admin or student)
- `full_name` - User's full name
- `email` - User's email address
- `phone` - User's phone number
- `created_at` - Auto timestamp for creation
- `updated_at` - Auto timestamp for last update

**Sample Data**:
- 1 Admin: `admin` / `password123`
- 20 Students: `student1` to `student20` with passwords `pass1` to `pass20`

---

### Table 2: `books`
**Purpose**: Store book catalog and inventory information

```sql
CREATE TABLE books (
    book_id VARCHAR(50) PRIMARY KEY,
    book_title VARCHAR(255) NOT NULL,
    author VARCHAR(100),
    isbn VARCHAR(20) UNIQUE,
    category VARCHAR(50),
    total_copies INT DEFAULT 1,
    available_copies INT DEFAULT 1,
    published_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Columns**:
- `book_id` - Unique book identifier (PRIMARY KEY)
- `book_title` - Title of the book
- `author` - Book author name
- `isbn` - International Standard Book Number (UNIQUE)
- `category` - Book category (Programming, Frontend, Backend, etc.)
- `total_copies` - Total number of copies in library
- `available_copies` - Number of copies available for issue
- `published_date` - Book publication date
- `created_at` - Auto timestamp
- `updated_at` - Auto timestamp

**Sample Data**:
- 10 Books with categories like Programming, Web Development, Databases, Frontend, Backend, etc.

Example Books:
- B001: TypeScript Handbook - Anders Hejlsberg
- B002: Web Development Basics - Jon Duckett
- B003: Database Design - C.J. Date
- B004: JavaScript Mastery - Kyle Simpson
- B005: React in Action - Mark Tielens Thomas
- B006: Node.js Guide - Felix Geisendörfer
- B007: CSS Mastery - Andy Budd
- B008: Python for Beginners - Mark Lutz
- B009: Data Science Essentials - James Patterson
- B010: Cloud Computing Guide - George Reese

---

### Table 3: `issued_books`
**Purpose**: Track currently issued books and their status

```sql
CREATE TABLE issued_books (
    issue_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    book_id VARCHAR(50) NOT NULL,
    book_title VARCHAR(255) NOT NULL,
    issued_date DATE NOT NULL,
    due_date DATE NOT NULL,
    status ENUM('active', 'overdue', 'returned') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
);
```

**Columns**:
- `issue_id` - Auto-incremented unique issue identifier
- `user_id` - Student/User who issued the book (FOREIGN KEY)
- `book_id` - Book ID (FOREIGN KEY)
- `book_title` - Title of the book
- `issued_date` - Date when book was issued
- `due_date` - Date by which book should be returned
- `status` - Current status (active/overdue/returned)
- `created_at` - Auto timestamp
- `updated_at` - Auto timestamp

**Relationships**:
- Links to `users` table via `user_id`
- Links to `books` table via `book_id`
- CASCADE DELETE: Deletes all issued books if user is deleted

**Sample Data**:
- 10 Records showing books issued to various students
- Mix of active and returned books

---

### Table 4: `returned_books`
**Purpose**: Archive of returned books with fine tracking

```sql
CREATE TABLE returned_books (
    return_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    book_id VARCHAR(50) NOT NULL,
    book_title VARCHAR(255) NOT NULL,
    issued_date DATE NOT NULL,
    returned_date DATE NOT NULL,
    fine_amount DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
);
```

**Columns**:
- `return_id` - Auto-incremented unique return identifier
- `user_id` - Student who returned the book (FOREIGN KEY)
- `book_id` - Book ID (FOREIGN KEY)
- `book_title` - Title of the book
- `issued_date` - Original issue date
- `returned_date` - Date when book was returned
- `fine_amount` - Any fine imposed for late return
- `created_at` - Auto timestamp

**Relationships**:
- Links to `users` table via `user_id`
- Links to `books` table via `book_id`
- CASCADE DELETE: Deletes all returned records if user is deleted

**Sample Data**:
- 4 Records showing historical book returns

---

## Part 3: Indexes for Performance

```sql
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_issued_books_user_id ON issued_books(user_id);
CREATE INDEX idx_issued_books_book_id ON issued_books(book_id);
CREATE INDEX idx_issued_books_status ON issued_books(status);
CREATE INDEX idx_returned_books_user_id ON returned_books(user_id);
CREATE INDEX idx_books_category ON books(category);
```

**Purpose**: Speed up queries by creating indexes on frequently searched columns

---

## Part 4: Data Insertion

### 4.1 Insert Admin User
```sql
INSERT INTO users (user_id, password, role, full_name, email, phone)
VALUES ('admin', 'password123', 'admin', 'Administrator', 'admin@library.com', '1234567890');
```

### 4.2 Insert 20 Student Users
```sql
INSERT INTO users (user_id, password, role, full_name, email, phone) 
VALUES 
('student1', 'pass123', 'student', 'Aarav Kumar', 'aarav.kumar@college.com', '9876543210'),
('student2', 'pass456', 'student', 'Bhavna Singh', 'bhavna.singh@college.com', '9876543211'),
-- ... (continues for student3 to student20)
```

### 4.3 Insert 10 Books
```sql
INSERT INTO books (book_id, book_title, author, isbn, category, total_copies, available_copies, published_date)
VALUES 
('B001', 'TypeScript Handbook', 'Anders Hejlsberg', '978-1234567890', 'Programming', 5, 5, '2020-01-15'),
('B002', 'Web Development Basics', 'Jon Duckett', '978-1234567891', 'Web Development', 8, 8, '2019-05-20'),
-- ... (continues for B003 to B010)
```

### 4.4 Insert 10 Issued Books Records
```sql
INSERT INTO issued_books (user_id, book_id, book_title, issued_date, due_date, status)
VALUES 
('student1', 'B004', 'JavaScript Mastery', '2024-01-18', '2024-02-18', 'active'),
('student2', 'B005', 'React in Action', '2024-01-22', '2024-02-22', 'active'),
-- ... (continues with more records)
```

### 4.5 Insert 4 Returned Books Records
```sql
INSERT INTO returned_books (user_id, book_id, book_title, issued_date, returned_date, fine_amount)
VALUES 
('student1', 'B004', 'JavaScript Mastery', '2024-01-18', '2024-02-15', 0.00),
('student3', 'B006', 'Node.js Guide', '2024-01-25', '2024-02-20', 0.00),
-- ... (continues with more records)
```

---

## Part 5: Database Relationships

```
┌─────────────────┐
│     users       │
├─────────────────┤
│ user_id (PK)    │
│ password        │
│ role            │
│ full_name       │
│ email           │
│ phone           │
└─────────────────┘
        │
        ├──── (1:N) ──── issued_books
        │
        └──── (1:N) ──── returned_books


┌─────────────────┐
│     books       │
├─────────────────┤
│ book_id (PK)    │
│ book_title      │
│ author          │
│ isbn            │
│ category        │
│ total_copies    │
│ available_copies│
│ published_date  │
└─────────────────┘
        │
        ├──── (1:N) ──── issued_books
        │
        └──── (1:N) ──── returned_books


┌──────────────────────┐
│   issued_books       │
├──────────────────────┤
│ issue_id (PK)        │
│ user_id (FK)         │
│ book_id (FK)         │
│ book_title           │
│ issued_date          │
│ due_date             │
│ status               │
└──────────────────────┘


┌──────────────────────┐
│   returned_books     │
├──────────────────────┤
│ return_id (PK)       │
│ user_id (FK)         │
│ book_id (FK)         │
│ book_title           │
│ issued_date          │
│ returned_date        │
│ fine_amount          │
└──────────────────────┘
```

---

## Part 6: Key Features

### 1. **Data Integrity**
- Foreign Key constraints ensure referential integrity
- CASCADE DELETE maintains consistency

### 2. **Audit Trail**
- `created_at` and `updated_at` timestamps track changes
- `returned_books` archive maintains historical records

### 3. **Role-Based Access**
- Users can be `admin` or `student`
- Different permissions based on role

### 4. **Book Availability Tracking**
- Separate columns for `total_copies` and `available_copies`
- Allows tracking of book inventory

### 5. **Issue Status Tracking**
- Status can be: active, overdue, or returned
- Helps identify overdue books

### 6. **Fine Management**
- `fine_amount` in returned_books table for late fees
- Can be used for calculating penalties

---

## Part 7: Sample Queries

### View all students
```sql
SELECT * FROM users WHERE role = 'student';
```

### View all active issues
```sql
SELECT * FROM issued_books WHERE status = 'active';
```

### View overdue books
```sql
SELECT * FROM issued_books WHERE due_date < CURDATE() AND status = 'active';
```

### Get books issued by a student
```sql
SELECT * FROM issued_books WHERE user_id = 'student1';
```

### Get total fine collected
```sql
SELECT SUM(fine_amount) FROM returned_books;
```

---

## Summary

| Aspect | Details |
|--------|---------|
| **Database** | library_db |
| **Tables** | 4 (users, books, issued_books, returned_books) |
| **Indexes** | 6 (for performance optimization) |
| **Users** | 1 Admin + 20 Students |
| **Books** | 10 sample books |
| **Initial Issues** | 10 records |
| **Initial Returns** | 4 records |
| **Relationships** | One-to-Many (1:N) |
| **Constraints** | Foreign Keys with CASCADE DELETE |

