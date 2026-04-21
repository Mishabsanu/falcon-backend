import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

// Import Routes
import authRoutes from './routes/auth.routes.js';
import workerRoutes from './routes/worker.routes.js';
import attendanceRoutes from './routes/attendance.routes.js';
import seedRoutes from './routes/seed.routes.js';
import breakdownRoutes from './routes/breakdown.routes.js';
import vehicleRoutes from './routes/vehicle.routes.js';
import invoiceRoutes from './routes/invoice.routes.js';

// Initialize Express
const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/workers', workerRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/seed', seedRoutes);
app.use('/api/breakdowns', breakdownRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/invoices', invoiceRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
