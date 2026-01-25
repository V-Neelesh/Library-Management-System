import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectMongoDB } from '../config/mongodb';
import User from '../models/User';
import Book from '../models/Book';
import BookIssue from '../models/BookIssue';
import BookReturn from '../models/BookReturn';

dotenv.config();

async function seed() {
  await connectMongoDB();

  const users = [
    {
      user_id: 'admin',
      user_name: 'Administrator',
      user_type: 'admin',
      email: 'admin@example.com',
      phone: '0000000000',
      password: 'password123',
      is_active: true,
    },
    {
      user_id: 'student1',
      user_name: 'Student One',
      user_type: 'student',
      email: 'student1@example.com',
      phone: '1111111111',
      password: 'pass1',
      is_active: true,
    },
    {
      user_id: 'student2',
      user_name: 'Student Two',
      user_type: 'student',
      email: 'student2@example.com',
      phone: '2222222222',
      password: 'pass2',
      is_active: true,
    },
    {
      user_id: 'student3',
      user_name: 'Student Three',
      user_type: 'student',
      email: 'student3@example.com',
      phone: '3333333333',
      password: 'pass3',
      is_active: true,
    },
    {
      user_id: 'student4',
      user_name: 'Student Four',
      user_type: 'student',
      email: 'student4@example.com',
      phone: '4444444444',
      password: 'pass4',
      is_active: true,
    },
    {
      user_id: 'student5',
      user_name: 'Student Five',
      user_type: 'student',
      email: 'student5@example.com',
      phone: '5555555555',
      password: 'pass5',
      is_active: true,
    },
  ];

  const books = [
    {
      title: 'TypeScript Handbook',
      author: 'Anders Hejlsberg',
      isbn: 'TS-001',
      category: 'Programming',
      total_copies: 5,
      available_copies: 5,
      is_active: true,
    },
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '978-0132350884',
      category: 'Programming',
      total_copies: 5,
      available_copies: 5,
      is_active: true,
    },
    {
      title: 'JavaScript Mastery',
      author: 'Kyle Simpson',
      isbn: 'JS-001',
      category: 'Programming',
      total_copies: 4,
      available_copies: 4,
      is_active: true,
    },
    {
      title: 'Harry Potter',
      author: 'J.K. Rowling',
      isbn: '978-0747532699',
      category: 'Fantasy',
      total_copies: 6,
      available_copies: 6,
      is_active: true,
    },
    {
      title: 'React in Action',
      author: 'Mark Tielens Thomas',
      isbn: 'REACT-001',
      category: 'Frontend',
      total_copies: 6,
      available_copies: 6,
      is_active: true,
    },
    {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      isbn: '978-0062316097',
      category: 'History',
      total_copies: 5,
      available_copies: 5,
      is_active: true,
    },
    {
      title: 'Database Design',
      author: 'C.J. Date',
      isbn: 'DB-001',
      category: 'Databases',
      total_copies: 3,
      available_copies: 3,
      is_active: true,
    },
    {
      title: 'Web Development Basics',
      author: 'Jon Duckett',
      isbn: 'WEB-001',
      category: 'Web',
      total_copies: 5,
      available_copies: 5,
      is_active: true,
    },
    {
      title: 'Ramayana',
      author: 'Valmiki',
      isbn: 'MYTH-001',
      category: 'Indian Mythology',
      total_copies: 4,
      available_copies: 4,
      is_active: true,
    },
    {
      title: 'Mahabharata',
      author: 'Vyasa',
      isbn: 'MYTH-002',
      category: 'Indian Mythology',
      total_copies: 4,
      available_copies: 4,
      is_active: true,
    },
    {
      title: 'The Immortals of Meluha',
      author: 'Amish Tripathi',
      isbn: 'MYTH-003',
      category: 'Indian Mythology',
      total_copies: 5,
      available_copies: 5,
      is_active: true,
    },
    {
      title: 'A Brief History of Time',
      author: 'Stephen Hawking',
      isbn: 'SCI-001',
      category: 'Science',
      total_copies: 6,
      available_copies: 6,
      is_active: true,
    },
    {
      title: 'Cosmos',
      author: 'Carl Sagan',
      isbn: 'SCI-002',
      category: 'Science',
      total_copies: 6,
      available_copies: 6,
      is_active: true,
    },
    {
      title: 'The Selfish Gene',
      author: 'Richard Dawkins',
      isbn: 'SCI-003',
      category: 'Science',
      total_copies: 5,
      available_copies: 5,
      is_active: true,
    },
    {
      title: 'Atomic Habits',
      author: 'James Clear',
      isbn: 'REC-001',
      category: 'Recommended',
      total_copies: 7,
      available_copies: 7,
      is_active: true,
    },
    {
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      isbn: 'REC-002',
      category: 'Recommended',
      total_copies: 7,
      available_copies: 7,
      is_active: true,
    },
  ];

  for (const u of users) {
    await User.updateOne({ user_id: u.user_id }, { $set: u }, { upsert: true });
  }

  for (const b of books) {
    await Book.updateOne({ isbn: b.isbn }, { $set: b }, { upsert: true });
  }

  // Seed sample issues and one return
  const student1 = await User.findOne({ user_id: 'student1' });
  const student2 = await User.findOne({ user_id: 'student2' });
  const tsBook = await Book.findOne({ isbn: 'TS-001' });
  const jsBook = await Book.findOne({ isbn: 'JS-001' });
  const reactBook = await Book.findOne({ isbn: 'REACT-001' });

  if (student1 && tsBook) {
    const existing = await BookIssue.findOne({ user_id: student1._id, book_id: tsBook._id, status: 'active' });
    if (!existing) {
      await BookIssue.create({
        book_id: tsBook._id,
        user_id: student1._id,
        issue_date: new Date(),
        due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'active'
      });
      await Book.updateOne({ _id: tsBook._id }, { $inc: { available_copies: -1 } });
    }
  }

  if (student2 && jsBook) {
    const existing = await BookIssue.findOne({ user_id: student2._id, book_id: jsBook._id, status: 'active' });
    if (!existing) {
      await BookIssue.create({
        book_id: jsBook._id,
        user_id: student2._id,
        issue_date: new Date(),
        // overdue by 3 days
        due_date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        status: 'overdue'
      });
      await Book.updateOne({ _id: jsBook._id }, { $inc: { available_copies: -1 } });
    }
  }

  if (student1 && reactBook) {
    const existingReturned = await BookIssue.findOne({ user_id: student1._id, book_id: reactBook._id, status: 'returned' });
    if (!existingReturned) {
      const issue = await BookIssue.create({
        book_id: reactBook._id,
        user_id: student1._id,
        issue_date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        due_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        status: 'returned',
        return_date: new Date()
      });
      await BookReturn.create({
        issue_id: issue._id,
        book_id: issue.book_id,
        user_id: issue.user_id,
        return_date: new Date()
      });
      // since returned, keep available copies consistent
    }
  }

  const userCount = await User.countDocuments();
  const bookCount = await Book.countDocuments();
  const activeIssues = await BookIssue.countDocuments({ status: 'active' });
  const overdueIssues = await BookIssue.countDocuments({ status: 'overdue' });
  const returnedIssues = await BookIssue.countDocuments({ status: 'returned' });
  console.log(JSON.stringify({ userCount, bookCount, activeIssues, overdueIssues, returnedIssues }, null, 2));

  await mongoose.disconnect();
}

seed().catch((e) => {
  process.exitCode = 1;
});
