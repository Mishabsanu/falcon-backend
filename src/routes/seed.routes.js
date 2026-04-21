import express from 'express';
const router = express.Router();
import { seedData } from '../controllers/seed.controller.js';

router.post('/', seedData);

export default router;
