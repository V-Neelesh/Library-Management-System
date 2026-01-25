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
exports.returnBook = exports.issueBook = exports.searchBooks = exports.getAllBooks = exports.insertBookMongo = exports.insertBooksFromJson = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const Book_1 = __importDefault(require("../models/Book"));
const User_1 = __importDefault(require("../models/User"));
const BookIssue_1 = __importDefault(require("../models/BookIssue"));
const BookReturn_1 = __importDefault(require("../models/BookReturn"));
const insertBooksFromJson = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const file = req.file;
        if (!file) {
            res.status(400).json({ status: 'error', message: 'No file uploaded' });
            return;
        }
        const filePath = path_1.default.resolve(file.path);
        const fileContent = fs_1.default.readFileSync(filePath, 'utf-8');
        let booksData;
        try {
            booksData = JSON.parse(fileContent);
        }
        catch (err) {
            res.status(400).json({ status: 'error', message: 'Invalid JSON format' });
            return;
        }
        const booksArray = Array.isArray(booksData) ? booksData : [booksData];
        const insertedBooks = yield Book_1.default.insertMany(booksArray);
        fs_1.default.unlinkSync(filePath);
        res.status(201).json({ status: 'success', message: 'Books inserted from JSON file', data: insertedBooks });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});
exports.insertBooksFromJson = insertBooksFromJson;
const insertBookMongo = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, author, isbn, publication_year, publisher, category, description, cover_image, total_copies, available_copies, is_active } = req.body;
        const book = new Book_1.default({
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
        yield book.save();
        res.status(201).json({ status: 'success', message: 'Book inserted into MongoDB', data: book });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});
exports.insertBookMongo = insertBookMongo;
const getAllBooks = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const books = yield Book_1.default.find({ is_active: true }).sort({ title: 1 }).lean();
        res.json({ status: 'success', data: books });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});
exports.getAllBooks = getAllBooks;
const searchBooks = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { category, q } = req.query;
        const filters = { is_active: true };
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
        const books = yield Book_1.default.find(filters).sort({ title: 1 }).lean();
        res.json({ status: 'success', data: books });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});
exports.searchBooks = searchBooks;
const issueBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { book_id, user_id, due_date } = req.body;
        if (!book_id || !user_id || !due_date) {
            res.status(400).json({ status: 'error', message: 'book_id, user_id and due_date are required' });
            return;
        }
        const book = yield Book_1.default.findById(book_id);
        if (!book || book.available_copies < 1) {
            res.status(400).json({ status: 'error', message: 'Book not available' });
            return;
        }
        const user = yield User_1.default.findOne({ user_id });
        if (!user) {
            res.status(404).json({ status: 'error', message: 'User not found' });
            return;
        }
        const issue = yield BookIssue_1.default.create({
            book_id: book._id,
            user_id: user._id,
            issue_date: new Date(),
            due_date: new Date(due_date),
            status: 'active'
        });
        yield Book_1.default.updateOne({ _id: book._id }, { $inc: { available_copies: -1 } });
        res.json({ status: 'success', message: 'Book issued successfully', data: issue });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});
exports.issueBook = issueBook;
const returnBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { issue_id, book_condition, fine_paid } = req.body;
        if (!issue_id) {
            res.status(400).json({ status: 'error', message: 'issue_id is required' });
            return;
        }
        const issue = yield BookIssue_1.default.findById(issue_id);
        if (!issue) {
            res.status(404).json({ status: 'error', message: 'Issue record not found' });
            return;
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
        res.json({ status: 'success', message: 'Book returned successfully' });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});
exports.returnBook = returnBook;
