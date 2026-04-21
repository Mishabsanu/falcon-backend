import express from 'express';
const router = express.Router();
import { createInvoice, getInvoices, updateInvoiceStatus } from '../controllers/invoice.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';

router.get('/', protect, adminOnly, getInvoices);
router.post('/', protect, adminOnly, createInvoice);
router.put('/:id/status', protect, adminOnly, updateInvoiceStatus);

export default router;
