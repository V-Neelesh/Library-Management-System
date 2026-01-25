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
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const mongodb_1 = require("../config/mongodb");
const User_1 = __importDefault(require("../models/User"));
const Book_1 = __importDefault(require("../models/Book"));
const BookIssue_1 = __importDefault(require("../models/BookIssue"));
const BookReturn_1 = __importDefault(require("../models/BookReturn"));
dotenv_1.default.config();
function seed() {
    return __awaiter(this, void 0, void 0, function* () {
        yield (0, mongodb_1.connectMongoDB)();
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
            yield User_1.default.updateOne({ user_id: u.user_id }, { $set: u }, { upsert: true });
        }
        for (const b of books) {
            yield Book_1.default.updateOne({ isbn: b.isbn }, { $set: b }, { upsert: true });
        }
        // Seed sample issues and one return
        const student1 = yield User_1.default.findOne({ user_id: 'student1' });
        const student2 = yield User_1.default.findOne({ user_id: 'student2' });
        const tsBook = yield Book_1.default.findOne({ isbn: 'TS-001' });
        const jsBook = yield Book_1.default.findOne({ isbn: 'JS-001' });
        const reactBook = yield Book_1.default.findOne({ isbn: 'REACT-001' });
        if (student1 && tsBook) {
            const existing = yield BookIssue_1.default.findOne({ user_id: student1._id, book_id: tsBook._id, status: 'active' });
            if (!existing) {
                yield BookIssue_1.default.create({
                    book_id: tsBook._id,
                    user_id: student1._id,
                    issue_date: new Date(),
                    due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                    status: 'active'
                });
                yield Book_1.default.updateOne({ _id: tsBook._id }, { $inc: { available_copies: -1 } });
            }
        }
        if (student2 && jsBook) {
            const existing = yield BookIssue_1.default.findOne({ user_id: student2._id, book_id: jsBook._id, status: 'active' });
            if (!existing) {
                yield BookIssue_1.default.create({
                    book_id: jsBook._id,
                    user_id: student2._id,
                    issue_date: new Date(),
                    // overdue by 3 days
                    due_date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                    status: 'overdue'
                });
                yield Book_1.default.updateOne({ _id: jsBook._id }, { $inc: { available_copies: -1 } });
            }
        }
        if (student1 && reactBook) {
            const existingReturned = yield BookIssue_1.default.findOne({ user_id: student1._id, book_id: reactBook._id, status: 'returned' });
            if (!existingReturned) {
                const issue = yield BookIssue_1.default.create({
                    book_id: reactBook._id,
                    user_id: student1._id,
                    issue_date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                    due_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                    status: 'returned',
                    return_date: new Date()
                });
                yield BookReturn_1.default.create({
                    issue_id: issue._id,
                    book_id: issue.book_id,
                    user_id: issue.user_id,
                    return_date: new Date()
                });
                // since returned, keep available copies consistent
            }
        }
        const userCount = yield User_1.default.countDocuments();
        const bookCount = yield Book_1.default.countDocuments();
        const activeIssues = yield BookIssue_1.default.countDocuments({ status: 'active' });
        const overdueIssues = yield BookIssue_1.default.countDocuments({ status: 'overdue' });
        const returnedIssues = yield BookIssue_1.default.countDocuments({ status: 'returned' });
        console.log(JSON.stringify({ userCount, bookCount, activeIssues, overdueIssues, returnedIssues }, null, 2));
        yield mongoose_1.default.disconnect();
    });
}
seed().catch((e) => {
    process.exitCode = 1;
});
