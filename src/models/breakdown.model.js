import mongoose from 'mongoose';

const breakdownSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vehicle_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  manual_vehicle: { type: String }, // For manual input if not in master
  date: { type: String, required: true },
  from_location: { type: String, required: true },
  to_location: { type: String, required: true },
  client_name: { type: String, required: true },
  client_vehicle_number: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['Pending', 'Ongoing', 'Completed'], default: 'Pending' },
  is_invoiced: { type: Boolean, default: false },
  start_image: { type: String },
  end_image: { type: String }
}, { timestamps: true });

export default mongoose.model('Breakdown', breakdownSchema);
