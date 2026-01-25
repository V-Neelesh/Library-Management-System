-- =====================================================
-- Library Management System - Complete Database Setup
-- =====================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS library_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE library_db;

-- =====================================================
-- Users Table
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    user_id VARCHAR(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PRIMARY KEY,
    user_name VARCHAR(100) NOT NULL,
    user_type ENUM('admin', 'student') NOT NULL DEFAULT 'student',
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(15),
    password VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- =====================================================
-- Books Table
-- =====================================================
CREATE TABLE IF NOT EXISTS books (
    book_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(100) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    publication_year INT,
    publisher VARCHAR(100),
    category VARCHAR(50),
    description TEXT,
    cover_image VARCHAR(255),
    total_copies INT DEFAULT 1,
    available_copies INT DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- =====================================================
-- Book Issues Table
-- =====================================================
CREATE TABLE IF NOT EXISTS book_issues (
    issue_id INT AUTO_INCREMENT PRIMARY KEY,
    book_id INT NOT NULL,
    user_id VARCHAR(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    return_date DATE,
    status ENUM('active', 'returned', 'overdue') DEFAULT 'active',
    fine_amount DECIMAL(10, 2) DEFAULT 0,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(book_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- =====================================================
-- Book Returns Table
-- =====================================================
CREATE TABLE IF NOT EXISTS book_returns (
    return_id INT AUTO_INCREMENT PRIMARY KEY,
    issue_id INT NOT NULL,
    book_id INT NOT NULL,
    user_id VARCHAR(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    return_date DATE NOT NULL,
    book_condition VARCHAR(50),
    fine_paid DECIMAL(10, 2) DEFAULT 0,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (issue_id) REFERENCES book_issues(issue_id),
    FOREIGN KEY (book_id) REFERENCES books(book_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- =====================================================
-- Audit Log Table
-- =====================================================
CREATE TABLE IF NOT EXISTS audit_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    action VARCHAR(100) NOT NULL,
    table_name VARCHAR(50),
    record_id INT,
    old_values JSON,
    new_values JSON,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- =====================================================
-- Sample Data - Users
-- =====================================================
INSERT INTO users (user_id, user_name, user_type, email, phone, password) VALUES
('ADMIN001', 'Admin User', 'admin', 'admin@library.com', '9999999999', 'admin@123'),
('STU001', 'John Doe', 'student', 'john@student.com', '9876543210', 'student@123'),
('STU002', 'Jane Smith', 'student', 'jane@student.com', '9876543211', 'student@123'),
('STU003', 'Robert Johnson', 'student', 'robert@student.com', '9876543212', 'student@123');

-- =====================================================
-- Sample Data - Books
-- =====================================================
INSERT INTO books (title, author, isbn, publication_year, publisher, category, description, total_copies, available_copies) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', '978-0-7432-7356-5', 1925, 'Scribner', 'Fiction', 'A classic American novel set in the Jazz Age', 3, 2),
('To Kill a Mockingbird', 'Harper Lee', '978-0-06-112008-4', 1960, 'J. B. Lippincott', 'Fiction', 'A gripping tale of racial injustice and childhood innocence', 2, 1),
('1984', 'George Orwell', '978-0-452-26423-9', 1949, 'Secker and Warburg', 'Fiction', 'A dystopian novel about totalitarianism', 4, 3),
('Pride and Prejudice', 'Jane Austen', '978-0-14-143951-8', 1813, 'T. Egerton', 'Romance', 'A romantic novel of manners', 3, 2),
('The Catcher in the Rye', 'J.D. Salinger', '978-0-316-76948-0', 1951, 'Little Brown', 'Fiction', 'Coming of age story', 2, 1),
('Brave New World', 'Aldous Huxley', '978-0-06-085052-4', 1932, 'Chatto & Windus', 'Science Fiction', 'A dystopian novel about the future', 3, 2),
('The Hobbit', 'J.R.R. Tolkien', '978-0-547-92822-8', 1937, 'Allen & Unwin', 'Fantasy', 'An adventure fantasy novel', 4, 4),
('Harry Potter and the Philosopher\'s Stone', 'J.K. Rowling', '978-0-439-13959-4', 1998, 'Bloomsbury', 'Fantasy', 'The first book in the Harry Potter series', 5, 3);

-- =====================================================
-- Sample Data - Book Issues
-- =====================================================
INSERT INTO book_issues (book_id, user_id, issue_date, due_date, status) VALUES
(1, 'STU001', CURDATE() - INTERVAL 5 DAY, CURDATE() + INTERVAL 9 DAY, 'active'),
(2, 'STU002', CURDATE() - INTERVAL 15 DAY, CURDATE() - INTERVAL 5 DAY, 'overdue'),
(3, 'STU003', CURDATE() - INTERVAL 3 DAY, CURDATE() + INTERVAL 11 DAY, 'active');

-- =====================================================
-- Create Indexes for Better Performance
-- =====================================================
CREATE INDEX idx_users_user_type ON users(user_type);
CREATE INDEX idx_books_category ON books(category);
CREATE INDEX idx_issues_user_id ON book_issues(user_id);
CREATE INDEX idx_issues_book_id ON book_issues(book_id);
CREATE INDEX idx_issues_status ON book_issues(status);
CREATE INDEX idx_returns_user_id ON book_returns(user_id);

-- =====================================================
-- Views for Common Queries
-- =====================================================

-- Active Book Issues View
CREATE VIEW active_issues AS
SELECT 
    bi.issue_id,
    bi.book_id,
    b.title as book_title,
    bi.user_id,
    u.user_name,
    bi.issue_date,
    bi.due_date,
    DATEDIFF(CURDATE(), bi.due_date) as days_overdue,
    bi.status
FROM book_issues bi
JOIN books b ON bi.book_id = b.book_id
JOIN users u ON bi.user_id = u.user_id
WHERE bi.status IN ('active', 'overdue');

-- Library Statistics View
CREATE VIEW library_stats AS
SELECT 
    (SELECT COUNT(*) FROM books) as total_books,
    (SELECT COUNT(*) FROM users WHERE user_type = 'student') as total_students,
    (SELECT COUNT(*) FROM book_issues WHERE status = 'active') as active_issues,
    (SELECT COUNT(*) FROM book_issues WHERE status = 'overdue') as overdue_issues,
    (SELECT SUM(available_copies) FROM books) as total_available_copies;

-- =====================================================
-- Setup Complete
-- =====================================================
-- Database setup is complete!
-- You can now connect to: library_db
-- Default credentials: root / n@ni8888
