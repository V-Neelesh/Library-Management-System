// src/routes/book.routes.ts
import express from 'express';
import multer from 'multer';
import { 
  getAllBooks, 
  insertBookMongo, 
  insertBooksFromJson, 
  searchBooks 
} from '../controllers/book.controller';
import { issueBook, returnBook, cancelIssue } from '../controllers/issue.controller';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });
// Upload and insert books from JSON file
router.post('/mongo/upload-json', upload.single('file'), insertBooksFromJson);


router.get('/', getAllBooks);
router.get('/search', searchBooks);
router.post('/issue', issueBook);
router.post('/return', returnBook);
router.post('/cancel', cancelIssue);
router.post('/mongo/insert', insertBookMongo);

export default router;
