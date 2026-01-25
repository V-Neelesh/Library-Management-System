# MySQL Database Setup Guide

## Quick Start

### 1. Open MySQL Workbench
- Launch **MySQL Workbench**
- Connect to your MySQL server

### 2. Execute the SQL Script
Follow one of these methods:

#### **Method A: Using File**
1. Go to **File → Open SQL Script**
2. Select `library_database.sql`
3. Click **Execute** (⚡ icon) or press `Ctrl+Shift+Enter`

#### **Method B: Copy-Paste**
1. Open the `library_database.sql` file
2. Copy all content
3. Paste into a new SQL tab in Workbench
4. Execute

---

## Database Schema Overview

### Tables Created

#### **1. users** - Stores user information
```sql
- user_id (PRIMARY KEY)
- password
- role (admin/student)
- full_name
- email
- phone
- created_at
- updated_at
```

#### **2. books** - Stores book catalog
```sql
- book_id (PRIMARY KEY)
- book_title
- author
- isbn (UNIQUE)
- category
- total_copies
- available_copies
- published_date
- created_at
- updated_at
```

#### **3. issued_books** - Tracks currently issued books
```sql
- issue_id (AUTO_INCREMENT PRIMARY KEY)
- user_id (FOREIGN KEY)
- book_id (FOREIGN KEY)
- book_title
- issued_date
- due_date
- status (active/overdue/returned)
- created_at
- updated_at
```

#### **4. returned_books** - Archive of returned books
```sql
- return_id (AUTO_INCREMENT PRIMARY KEY)
- user_id (FOREIGN KEY)
- book_id (FOREIGN KEY)
- book_title
- issued_date
- returned_date
- fine_amount
- created_at
```

---

## Data Inserted

### Users
- **1 Admin**: admin / password123
- **20 Students**: student1 to student20 with different passwords

### Books
- **10 Sample Books** with various categories (Programming, Frontend, Backend, Databases, etc.)

### Issued Books
- **10 Records** showing current and past issued books

### Returned Books
- **4 Records** showing historical returns

---

## Common Queries

### 1. View All Students
```sql
SELECT * FROM users WHERE role = 'student';
```

### 2. View Student by ID
```sql
SELECT * FROM users WHERE user_id = 'student1';
```

### 3. View All Available Books
```sql
SELECT * FROM books WHERE available_copies > 0;
```

### 4. View Books Issued to a Student
```sql
SELECT * FROM issued_books WHERE user_id = 'student1';
```

### 5. View Overdue Books
```sql
SELECT * FROM issued_books 
WHERE status = 'active' AND due_date < CURDATE();
```

### 6. View Books by Category
```sql
SELECT * FROM books WHERE category = 'Programming';
```

### 7. Get Total Books Issued
```sql
SELECT COUNT(*) AS total_issued FROM issued_books WHERE status = 'active';
```

### 8. Get Average Books Per Student
```sql
SELECT AVG(issued_count) FROM (
    SELECT user_id, COUNT(*) AS issued_count 
    FROM issued_books 
    GROUP BY user_id
) AS stats;
```

---

## Adding New Data

### 1. Add a New Student
```sql
INSERT INTO users (user_id, password, role, full_name, email, phone)
VALUES ('student21', 'pass21', 'student', 'New Student', 'new@college.com', '9876543230');
```

### 2. Add a New Book
```sql
INSERT INTO books (book_id, book_title, author, isbn, category, total_copies, available_copies)
VALUES ('B011', 'Machine Learning Guide', 'Andrew Ng', '978-1111111111', 'ML/AI', 3, 3);
```

### 3. Issue a Book
```sql
INSERT INTO issued_books (user_id, book_id, book_title, issued_date, due_date, status)
VALUES ('student1', 'B001', 'TypeScript Handbook', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 30 DAY), 'active');
```

### 4. Return a Book
```sql
-- First, insert into returned_books
INSERT INTO returned_books (user_id, book_id, book_title, issued_date, returned_date, fine_amount)
SELECT user_id, book_id, book_title, issued_date, CURDATE(), 0.00
FROM issued_books
WHERE user_id = 'student1' AND book_id = 'B001';

-- Then, delete from issued_books
DELETE FROM issued_books WHERE user_id = 'student1' AND book_id = 'B001';
```

---

## Updating Data

### 1. Update Student Email
```sql
UPDATE users 
SET email = 'newemail@college.com' 
WHERE user_id = 'student1';
```

### 2. Update Book Availability
```sql
UPDATE books 
SET available_copies = 5 
WHERE book_id = 'B001';
```

### 3. Mark Book as Overdue
```sql
UPDATE issued_books 
SET status = 'overdue' 
WHERE due_date < CURDATE() AND status = 'active';
```

---

## Deletion Queries (Use with Caution!)

### 1. Delete a Student (cascades to issued/returned books)
```sql
DELETE FROM users WHERE user_id = 'student99';
```

### 2. Delete a Book
```sql
DELETE FROM books WHERE book_id = 'B099';
```

### 3. Clear All Issued Books
```sql
DELETE FROM issued_books;
```

---

## Backup & Export

### 1. Export Database
In MySQL Workbench:
1. Right-click database → **Export Dump**
2. Choose location to save
3. Click **Export All**

### 2. Import Database
In MySQL Workbench:
1. Go to **Server → Data Import**
2. Select **Import from Self-Contained File**
3. Choose your backup file
4. Click **Start Import**

---

## Verification Queries

Run these after setup to verify everything is working:

```sql
-- Count records in each table
SELECT 'users' AS table_name, COUNT(*) AS record_count FROM users
UNION ALL
SELECT 'books', COUNT(*) FROM books
UNION ALL
SELECT 'issued_books', COUNT(*) FROM issued_books
UNION ALL
SELECT 'returned_books', COUNT(*) FROM returned_books;

-- Check student count
SELECT COUNT(*) AS total_students FROM users WHERE role = 'student';

-- Check book count
SELECT COUNT(*) AS total_books FROM books;

-- Check active issues
SELECT COUNT(*) AS active_issues FROM issued_books WHERE status = 'active';
```

---

## Connecting Backend to Database

Once database is set up, update your Node.js backend to connect:

```typescript
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'library_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Access denied for user" | Check MySQL username/password |
| "Unknown database" | Run the CREATE DATABASE statement first |
| "Foreign key constraint fails" | Ensure parent records exist first |
| "Duplicate entry" | Check for unique constraints (isbn, book_id, user_id) |

---

## Statistics Query

Get a complete overview of your library:

```sql
SELECT 
    (SELECT COUNT(*) FROM users WHERE role = 'student') AS total_students,
    (SELECT COUNT(*) FROM books) AS total_books,
    (SELECT COUNT(*) FROM issued_books WHERE status = 'active') AS active_issues,
    (SELECT COUNT(*) FROM returned_books) AS books_returned,
    (SELECT SUM(fine_amount) FROM returned_books) AS total_fines_collected;
```
