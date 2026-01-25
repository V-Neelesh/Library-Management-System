import fs from 'fs';
import path from 'path';
import { Request, Response } from 'express';
import Book from '../models/Book';
import User from '../models/User';
import BookIssue from '../models/BookIssue';
import BookReturn from '../models/BookReturn';

export const insertBooksFromJson = async (req: Request, res: Response): Promise<void> => {
  try {
    const file = (req as any).file;
    if (!file) {
      res.status(400).json({ status: 'error', message: 'No file uploaded' });
      return;
    }
    const filePath = path.resolve(file.path);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    let booksData;
    try {
      booksData = JSON.parse(fileContent);
    } catch (err) {
      res.status(400).json({ status: 'error', message: 'Invalid JSON format' });
      return;
    }
    const booksArray = Array.isArray(booksData) ? booksData : [booksData];
    const insertedBooks = await Book.insertMany(booksArray);
    fs.unlinkSync(filePath);
    res.status(201).json({ status: 'success', message: 'Books inserted from JSON file', data: insertedBooks });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const insertBookMongo = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      title,
      author,
      isbn,
      publication_year,
      publisher,
      category,
      description,
      cover_image,
      total_copies,
      available_copies,
      is_active
    } = req.body;

    const book = new Book({
      title,
      author,
      isbn,
      publication_year,
      publisher,
      category,
      description,
      cover_image,
      total_copies,
      available_copies,
      is_active
    });
    await book.save();
    res.status(201).json({ status: 'success', message: 'Book inserted into MongoDB', data: book });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const getAllBooks = async (_req: Request, res: Response): Promise<void> => {
  try {
    const books = await Book.find({ is_active: true }).sort({ title: 1 }).lean();
    res.json({ status: 'success', data: books });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const searchBooks = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, q } = req.query as { category?: string; q?: string };
    const filters: any = { is_active: true };
    if (category && category.trim().length > 0) {
      filters.category = { $regex: new RegExp(category.trim(), 'i') };
    }
    if (q && q.trim().length > 0) {
      filters.$or = [
        { title: { $regex: new RegExp(q.trim(), 'i') } },
        { author: { $regex: new RegExp(q.trim(), 'i') } },
        { isbn: { $regex: new RegExp(q.trim(), 'i') } }
      ];
    }
    const books = await Book.find(filters).sort({ title: 1 }).lean();
    res.json({ status: 'success', data: books });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const issueBook = async (req: Request, res: Response): Promise<void> => {
  try {
    const { book_id, user_id, due_date } = req.body;
    if (!book_id || !user_id || !due_date) {
      res.status(400).json({ status: 'error', message: 'book_id, user_id and due_date are required' });
      return;
    }
    const book = await Book.findById(book_id);
    if (!book || book.available_copies < 1) {
      res.status(400).json({ status: 'error', message: 'Book not available' });
      return;
    }
    const user = await User.findOne({ user_id });
    if (!user) {
      res.status(404).json({ status: 'error', message: 'User not found' });
      return;
    }
    const issue = await BookIssue.create({
      book_id: book._id,
      user_id: user._id,
      issue_date: new Date(),
      due_date: new Date(due_date),
      status: 'active'
    });
    await Book.updateOne({ _id: book._id }, { $inc: { available_copies: -1 } });
    res.json({ status: 'success', message: 'Book issued successfully', data: issue });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const returnBook = async (req: Request, res: Response): Promise<void> => {
  try {
    const { issue_id, book_condition, fine_paid } = req.body;
    if (!issue_id) {
      res.status(400).json({ status: 'error', message: 'issue_id is required' });
      return;
    }
    const issue = await BookIssue.findById(issue_id);
    if (!issue) {
      res.status(404).json({ status: 'error', message: 'Issue record not found' });
      return;
    }
    issue.status = 'returned';
    issue.return_date = new Date();
    await issue.save();
    await BookReturn.create({
      issue_id: issue._id,
      book_id: issue.book_id,
      user_id: issue.user_id,
      return_date: new Date(),
      book_condition: book_condition || null,
      fine_paid: fine_paid || 0
    });
    await Book.updateOne({ _id: issue.book_id }, { $inc: { available_copies: 1 } });
    res.json({ status: 'success', message: 'Book returned successfully' });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};
