import Breakdown from '../models/breakdown.model.js';
import { uploadToCloudinary } from '../utils/cloudinary.js';
import { validationResult } from 'express-validator';

// @desc    Create new breakdown entry
// @route   POST /api/breakdowns
// @access  Private
const createBreakdown = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { 
    vehicle_id, 
    manual_vehicle, 
    date, 
    from_location, 
    to_location, 
    client_name, 
    client_vehicle_number, 
    description,
    start_image,
    end_image
  } = req.body;

  try {
    // Parallel upload to Cloudinary if images provided
    const [startUrl, endUrl] = await Promise.all([
      uploadToCloudinary(start_image),
      uploadToCloudinary(end_image)
    ]);

    const breakdown = await Breakdown.create({
      user_id: (req.user.role === 'Admin' && req.body.user_id && req.body.user_id !== '') ? req.body.user_id : req.user._id,
      vehicle_id: (vehicle_id && vehicle_id !== '') ? vehicle_id : undefined,
      manual_vehicle,
      date: date || new Date().toISOString().split('T')[0],
      from_location,
      to_location,
      client_name,
      client_vehicle_number,
      description,
      status: 'Pending',
      start_image: startUrl,
      end_image: endUrl
    });

    res.status(201).json(breakdown);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all breakdowns (Admin sees all, User sees own)
// @route   GET /api/breakdowns
// @access  Private
const getBreakdowns = async (req, res) => {
  try {
    let breakdowns;
    if (req.user.role === 'Admin') {
      breakdowns = await Breakdown.find()
        .populate('user_id', 'name phone')
        .populate('vehicle_id', 'vehicle_number type');
    } else {
      breakdowns = await Breakdown.find({ user_id: req.user._id })
        .populate('vehicle_id', 'vehicle_number type');
    }
    res.json(breakdowns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update breakdown status
// @route   PUT /api/breakdowns/:id/status
// @access  Private
const updateStatus = async (req, res) => {
  try {
    const breakdown = await Breakdown.findById(req.params.id);
    if (!breakdown) return res.status(404).json({ message: 'Breakdown not found' });

    // Users can only update their own if it's pending
    if (req.user.role !== 'Admin' && breakdown.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (req.body.status) breakdown.status = req.body.status;
    
    if (req.body.end_image) {
      const imageUrl = await uploadToCloudinary(req.body.end_image);
      breakdown.end_image = imageUrl;
    }
    
    await breakdown.save();
    res.json(breakdown);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createBreakdown, getBreakdowns, updateStatus };
