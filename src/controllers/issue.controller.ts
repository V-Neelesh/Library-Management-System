import { Request, Response } from 'express';
import Book from '../models/Book';
import User from '../models/User';
import BookIssue from '../models/BookIssue';
import BookReturn from '../models/BookReturn';

export async function issueBook(req: Request, res: Response) {
    const { book_id, user_id, due_date } = req.body;
    if (!book_id || !user_id || !due_date) {
        return res.status(400).json({ status: 'error', message: 'book_id, user_id and due_date are required' });
    }
    try {
        const book = await Book.findById(book_id);
        if (!book || book.available_copies < 1) {
            return res.status(400).json({ status: 'error', message: 'Book not available' });
        }
        const user = await User.findOne({ user_id });
        if (!user) {
            return res.status(404).json({ status: 'error', message: 'User not found' });
        }
        const issue = await BookIssue.create({
            book_id: book._id,
            user_id: user._id,
            issue_date: new Date(),
            due_date: new Date(due_date),
            status: 'active'
        });
        await Book.updateOne({ _id: book._id }, { $inc: { available_copies: -1 } });
        return res.json({ status: 'success', message: 'Book issued successfully', data: issue });
    } catch (error: any) {
        return res.status(500).json({ status: 'error', message: error.message });
    }
}

export async function returnBook(req: Request, res: Response) {
    const { issue_id, book_condition, fine_paid } = req.body;
    if (!issue_id) {
        return res.status(400).json({ status: 'error', message: 'issue_id is required' });
    }
    try {
        const issue = await BookIssue.findById(issue_id);
        if (!issue) {
            return res.status(404).json({ status: 'error', message: 'Issue not found' });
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
        return res.json({ status: 'success', message: 'Book returned successfully' });
    } catch (error: any) {
        return res.status(500).json({ status: 'error', message: error.message });
    }
}

export async function listActiveIssues(_req: Request, res: Response) {
    try {
        const rows = await BookIssue.find({ status: { $in: ['active', 'overdue'] } })
            .populate('book_id', 'title author isbn')
            .populate('user_id', 'user_name')
            .sort({ issue_date: -1 })
            .lean();
        return res.json({ status: 'success', data: rows });
    } catch (error: any) {
        return res.status(500).json({ status: 'error', message: error.message });
    }
}

export async function cancelIssue(req: Request, res: Response) {
    const { issue_id } = req.body.issue_id ? req.body : req.params;
    if (!issue_id) {
        return res.status(400).json({ status: 'error', message: 'issue_id is required' });
    }
    try {
        const issue = await BookIssue.findById(issue_id);
        if (!issue) {
            return res.status(404).json({ status: 'error', message: 'Issue not found' });
        }
        await Book.updateOne({ _id: issue.book_id }, { $inc: { available_copies: 1 } });
        await BookIssue.deleteOne({ _id: issue._id });
        return res.json({ status: 'success', message: 'Issue cancelled and removed' });
    } catch (error: any) {
        return res.status(500).json({ status: 'error', message: error.message });
    }
}
