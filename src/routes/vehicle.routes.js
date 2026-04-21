import express from 'express';
const router = express.Router();
import { getVehicles, addVehicle, updateVehicle } from '../controllers/vehicle.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';

router.get('/', protect, getVehicles);
router.post('/', protect, adminOnly, addVehicle);
router.put('/:id', protect, adminOnly, updateVehicle);

export default router;
