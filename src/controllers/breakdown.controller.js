import Breakdown from '../models/breakdown.model.js';

// @desc    Create new breakdown entry
// @route   POST /api/breakdowns
// @access  Private
const createBreakdown = async (req, res) => {
  const { 
    vehicle_id, 
    manual_vehicle, 
    date, 
    from_location, 
    to_location, 
    client_name, 
    client_vehicle_number, 
    description 
  } = req.body;

  try {
    const breakdown = await Breakdown.create({
      user_id: (req.user.role === 'Admin' && req.body.user_id) ? req.body.user_id : req.user._id,
      vehicle_id,
      manual_vehicle,
      date: date || new Date().toISOString().split('T')[0],
      from_location,
      to_location,
      client_name,
      client_vehicle_number,
      description,
      status: 'Pending',
      start_image: req.body.start_image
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

    breakdown.status = req.body.status || breakdown.status;
    if (req.body.end_image) breakdown.end_image = req.body.end_image;
    
    await breakdown.save();
    res.json(breakdown);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createBreakdown, getBreakdowns, updateStatus };
