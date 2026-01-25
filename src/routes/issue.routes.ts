// src/routes/issue.routes.ts
import express from 'express';
import User from '../models/User';
import BookIssue from '../models/BookIssue';
import { listActiveIssues, cancelIssue } from '../controllers/issue.controller';

const router = express.Router();

// Get user's issued books
router.get('/user/:user_id', async (req, res) => {
  try {
    const { user_id } = req.params;
    const user = await User.findOne({ user_id });
    if (!user) {
      return res.status(404).json({ status: 'error', message: 'User not found' });
    }
    const rows = await BookIssue.find({ user_id: user._id, status: 'active' })
      .populate('book_id', 'title author')
      .sort({ issue_date: -1 })
      .lean();
    res.json({ status: 'success', data: rows });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all active issues (admin)
router.get('/', async (req, res) => {
  try {
    return listActiveIssues(req, res);
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Cancel an issue (admin)
router.delete('/:issue_id', async (req, res) => {
  try {
    return cancelIssue(req, res);
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

export default router;
