import express from 'express';
const router = express.Router();
import { createBreakdown, getBreakdowns, updateStatus } from '../controllers/breakdown.controller.js';
import { protect } from '../middleware/auth.js';

router.post('/', protect, createBreakdown);
router.get('/', protect, getBreakdowns);
router.put('/:id/status', protect, updateStatus);

export default router;
