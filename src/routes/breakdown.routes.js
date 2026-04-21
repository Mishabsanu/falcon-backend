import express from 'express';
import { body } from 'express-validator';
const router = express.Router();
import { createBreakdown, getBreakdowns, updateStatus } from '../controllers/breakdown.controller.js';
import { protect } from '../middleware/auth.js';

const validateBreakdown = [
  body('from_location').notEmpty().withMessage('Pickup location is required'),
  body('to_location').notEmpty().withMessage('Drop-off location is required'),
  body('client_name').notEmpty().withMessage('Client name is required'),
  body('client_vehicle_number').notEmpty().withMessage('Client vehicle number is required')
];

router.post('/', protect, validateBreakdown, createBreakdown);
router.get('/', protect, getBreakdowns);
router.put('/:id/status', protect, updateStatus);

export default router;
