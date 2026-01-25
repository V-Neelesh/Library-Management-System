// src/app.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { connectMongoDB } from './config/mongodb';

// Routes
import authRoutes from './routes/auth.routes';
import bookRoutes from './routes/book.routes';
import issueRoutes from './routes/issue.routes';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
connectMongoDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from viewPage
const viewPagePath = path.join(__dirname, '../viewPage');
app.use(express.static(viewPagePath));
app.use('/viewPage', express.static(viewPagePath));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/issues', issueRoutes);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// **FIX: Serve Login.html from the correct path**
app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(viewPagePath, 'Login.html'));
});

// **ADD: Serve other HTML pages**
app.get('/admin.html', (req: Request, res: Response) => {
  res.sendFile(path.join(viewPagePath, 'admin.html'));
});

app.get('/student%20page.html', (req: Request, res: Response) => {
  res.sendFile(path.join(viewPagePath, 'student page.html'));
});

app.get('/view_book.html', (req: Request, res: Response) => {
  res.sendFile(path.join(viewPagePath, 'view_book.html'));
});

app.get('/issuebook.html', (req: Request, res: Response) => {
  res.sendFile(path.join(viewPagePath, 'issuebook.html'));
});

app.get('/returnbook.html', (req: Request, res: Response) => {
  res.sendFile(path.join(viewPagePath, 'returnbook.html'));
});

// 404 handler
app.use((req: Request, res: Response) => {
  console.log(`404: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`
  });
});

// Error handler
app.use((err: any, req: Request, res: Response, next: Function) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
    ╔═════════════════════════════════════════════════════╗
    ║  Library Management System                          ║
    ║  Version: 1.0.0                                     ║
    ║  Environment: ${process.env.NODE_ENV || 'development'}                       ║
    ╚═════════════════════════════════════════════════════╝
    
    🚀 Server running at http://localhost:${PORT}
    📚 API Prefix: /api
    📁 Frontend served from: ${viewPagePath}
    ✅ Ready to accept requests...
  `);
});

export default app;
