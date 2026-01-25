// src/routes/auth.routes.ts
import express from 'express';
import { login, listUsers } from '../controllers/auth.controller';

const router = express.Router();

router.post('/login', login);
router.get('/debug', listUsers);

export default router;
