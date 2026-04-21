import express from 'express';
const router = express.Router();
import { getWorkers, createWorker, updateWorker, deleteWorker } from '../controllers/worker.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';

router.get('/', protect, adminOnly, getWorkers);
router.post('/', protect, adminOnly, createWorker);
router.put('/:id', protect, adminOnly, updateWorker);
router.delete('/:id', protect, adminOnly, deleteWorker);

export default router;
