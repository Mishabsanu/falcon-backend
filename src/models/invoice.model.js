import mongoose from 'mongoose';

const invoiceSchema = new mongoose.Schema({
  breakdown_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Breakdown', required: true },
  amount: { type: Number, required: true },
  extra_charges: { type: Number, default: 0 },
  notes: { type: String },
  status: { type: String, enum: ['Paid', 'Unpaid'], default: 'Unpaid' },
  created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model('Invoice', invoiceSchema);
