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
// src/routes/issue.routes.ts
const express_1 = __importDefault(require("express"));
const User_1 = __importDefault(require("../models/User"));
const BookIssue_1 = __importDefault(require("../models/BookIssue"));
const issue_controller_1 = require("../controllers/issue.controller");
const router = express_1.default.Router();
// Get user's issued books
router.get('/user/:user_id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { user_id } = req.params;
        const user = yield User_1.default.findOne({ user_id });
        if (!user) {
            return res.status(404).json({ status: 'error', message: 'User not found' });
        }
        const rows = yield BookIssue_1.default.find({ user_id: user._id, status: 'active' })
            .populate('book_id', 'title author')
            .sort({ issue_date: -1 })
            .lean();
        res.json({ status: 'success', data: rows });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
}));
// Get all active issues (admin)
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return (0, issue_controller_1.listActiveIssues)(req, res);
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
}));
// Cancel an issue (admin)
router.delete('/:issue_id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return (0, issue_controller_1.cancelIssue)(req, res);
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
}));
exports.default = router;
