"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.issueBook = issueBook;
exports.returnBook = returnBook;
exports.listActiveIssues = listActiveIssues;
exports.cancelIssue = cancelIssue;
const Book_1 = __importDefault(require("../models/Book"));
const User_1 = __importDefault(require("../models/User"));
const BookIssue_1 = __importDefault(require("../models/BookIssue"));
const BookReturn_1 = __importDefault(require("../models/BookReturn"));
function issueBook(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { book_id, user_id, due_date } = req.body;
        if (!book_id || !user_id || !due_date) {
            return res.status(400).json({ status: 'error', message: 'book_id, user_id and due_date are required' });
        }
        try {
            const book = yield Book_1.default.findById(book_id);
            if (!book || book.available_copies < 1) {
                return res.status(400).json({ status: 'error', message: 'Book not available' });
            }
            const user = yield User_1.default.findOne({ user_id });
            if (!user) {
                return res.status(404).json({ status: 'error', message: 'User not found' });
            }
            const issue = yield BookIssue_1.default.create({
                book_id: book._id,
                user_id: user._id,
                issue_date: new Date(),
                due_date: new Date(due_date),
                status: 'active'
            });
            yield Book_1.default.updateOne({ _id: book._id }, { $inc: { available_copies: -1 } });
            return res.json({ status: 'success', message: 'Book issued successfully', data: issue });
        }
        catch (error) {
            return res.status(500).json({ status: 'error', message: error.message });
        }
    });
}
function returnBook(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { issue_id, book_condition, fine_paid } = req.body;
        if (!issue_id) {
            return res.status(400).json({ status: 'error', message: 'issue_id is required' });
        }
        try {
            const issue = yield BookIssue_1.default.findById(issue_id);
            if (!issue) {
                return res.status(404).json({ status: 'error', message: 'Issue not found' });
            }
            issue.status = 'returned';
            issue.return_date = new Date();
            yield issue.save();
            yield BookReturn_1.default.create({
                issue_id: issue._id,
                book_id: issue.book_id,
                user_id: issue.user_id,
                return_date: new Date(),
                book_condition: book_condition || null,
                fine_paid: fine_paid || 0
            });
            yield Book_1.default.updateOne({ _id: issue.book_id }, { $inc: { available_copies: 1 } });
            return res.json({ status: 'success', message: 'Book returned successfully' });
        }
        catch (error) {
            return res.status(500).json({ status: 'error', message: error.message });
        }
    });
}
function listActiveIssues(_req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const rows = yield BookIssue_1.default.find({ status: { $in: ['active', 'overdue'] } })
                .populate('book_id', 'title author isbn')
                .populate('user_id', 'user_name')
                .sort({ issue_date: -1 })
                .lean();
            return res.json({ status: 'success', data: rows });
        }
        catch (error) {
            return res.status(500).json({ status: 'error', message: error.message });
        }
    });
}
function cancelIssue(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { issue_id } = req.body.issue_id ? req.body : req.params;
        if (!issue_id) {
            return res.status(400).json({ status: 'error', message: 'issue_id is required' });
        }
        try {
            const issue = yield BookIssue_1.default.findById(issue_id);
            if (!issue) {
                return res.status(404).json({ status: 'error', message: 'Issue not found' });
            }
            yield Book_1.default.updateOne({ _id: issue.book_id }, { $inc: { available_copies: 1 } });
            yield BookIssue_1.default.deleteOne({ _id: issue._id });
            return res.json({ status: 'success', message: 'Issue cancelled and removed' });
        }
        catch (error) {
            return res.status(500).json({ status: 'error', message: error.message });
        }
    });
}
