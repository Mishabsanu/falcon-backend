import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  vehicle_number: { type: String, required: true, unique: true },
  type: { type: String, required: true }, // e.g., Tow Truck, Pickup
  status: { type: String, enum: ['Available', 'Maintenance', 'Busy'], default: 'Available' }
}, { timestamps: true });

export default mongoose.model('Vehicle', vehicleSchema);
