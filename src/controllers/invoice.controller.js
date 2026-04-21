import Invoice from '../models/invoice.model.js';
import Breakdown from '../models/breakdown.model.js';
import { validationResult } from 'express-validator';

// @desc    Create new invoice
// @route   POST /api/invoices
// @access  Private/Admin
const createInvoice = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { breakdown_id, amount, extra_charges, notes } = req.body;

  try {
    const invoice = await Invoice.create({
      breakdown_id,
      amount,
      extra_charges,
      notes,
      created_by: req.user._id,
      status: 'Unpaid'
    });

    // Mark parent breakdown as invoiced
    await Breakdown.findByIdAndUpdate(breakdown_id, { is_invoiced: true });

    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private/Admin
const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate({
        path: 'breakdown_id',
        populate: { path: 'user_id', select: 'name' }
      })
      .populate('created_by', 'name');
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update invoice status
// @route   PUT /api/invoices/:id/status
// @access  Private/Admin
const updateInvoiceStatus = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    invoice.status = req.body.status || invoice.status;
    await invoice.save();
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createInvoice, getInvoices, updateInvoiceStatus };
