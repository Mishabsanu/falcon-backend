import express from 'express';
const router = express.Router();
import { loginUser, registerUser } from '../controllers/auth.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';

router.post('/login', loginUser);
router.post('/register', protect, adminOnly, registerUser);

export default router;
