import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  in_time: { type: String, required: true }, // Format: HH:mm
  out_time: { type: String, default: null } 
}, { timestamps: true });

export default mongoose.model('Attendance', attendanceSchema);
