"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/app.ts
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const mongodb_1 = require("./config/mongodb");
// Routes
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const book_routes_1 = __importDefault(require("./routes/book.routes"));
const issue_routes_1 = __importDefault(require("./routes/issue.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Database connection
(0, mongodb_1.connectMongoDB)();
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Serve static files from viewPage
const viewPagePath = path_1.default.join(__dirname, '../viewPage');
app.use(express_1.default.static(viewPagePath));
app.use('/viewPage', express_1.default.static(viewPagePath));
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/books', book_routes_1.default);
app.use('/api/issues', issue_routes_1.default);
// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});
// **FIX: Serve Login.html from the correct path**
app.get('/', (req, res) => {
    res.sendFile(path_1.default.join(viewPagePath, 'Login.html'));
});
// **ADD: Serve other HTML pages**
app.get('/admin.html', (req, res) => {
    res.sendFile(path_1.default.join(viewPagePath, 'admin.html'));
});
app.get('/student%20page.html', (req, res) => {
    res.sendFile(path_1.default.join(viewPagePath, 'student page.html'));
});
app.get('/view_book.html', (req, res) => {
    res.sendFile(path_1.default.join(viewPagePath, 'view_book.html'));
});
app.get('/issuebook.html', (req, res) => {
    res.sendFile(path_1.default.join(viewPagePath, 'issuebook.html'));
});
app.get('/returnbook.html', (req, res) => {
    res.sendFile(path_1.default.join(viewPagePath, 'returnbook.html'));
});
// 404 handler
app.use((req, res) => {
    console.log(`404: ${req.method} ${req.originalUrl}`);
    res.status(404).json({
        status: 'error',
        message: `Route ${req.originalUrl} not found`
    });
});
// Error handler
app.use((err, req, res, next) => {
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
exports.default = app;
