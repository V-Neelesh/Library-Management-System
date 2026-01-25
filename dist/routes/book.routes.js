"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/book.routes.ts
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const book_controller_1 = require("../controllers/book.controller");
const issue_controller_1 = require("../controllers/issue.controller");
const router = express_1.default.Router();
const upload = (0, multer_1.default)({ dest: 'uploads/' });
// Upload and insert books from JSON file
router.post('/mongo/upload-json', upload.single('file'), book_controller_1.insertBooksFromJson);
router.get('/', book_controller_1.getAllBooks);
router.get('/search', book_controller_1.searchBooks);
router.post('/issue', issue_controller_1.issueBook);
router.post('/return', issue_controller_1.returnBook);
router.post('/cancel', issue_controller_1.cancelIssue);
router.post('/mongo/insert', book_controller_1.insertBookMongo);
exports.default = router;
