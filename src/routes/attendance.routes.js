import express from 'express';
const router = express.Router();
import { checkIn, checkOut, getAllAttendance } from '../controllers/attendance.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';

router.post('/checkin', protect, checkIn);
router.put('/checkout', protect, checkOut);
router.get('/', protect, getAllAttendance);

export default router;
