import Attendance from '../models/attendance.model.js';

// @desc    Mark Check-in
// @route   POST /api/attendance/checkin
// @access  Private
const checkIn = async (req, res) => {
  const date = new Date().toISOString().split('T')[0];
  const in_time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });

  try {
    const existing = await Attendance.findOne({ user_id: req.user._id, date });
    if (existing) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    const attendance = await Attendance.create({
      user_id: req.user._id,
      date,
      in_time
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark Check-out
// @route   PUT /api/attendance/checkout
// @access  Private
const checkOut = async (req, res) => {
  const date = new Date().toISOString().split('T')[0];
  const out_time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });

  try {
    const attendance = await Attendance.findOne({ user_id: req.user._id, date });
    if (!attendance) {
      return res.status(404).json({ message: 'No check-in record found for today' });
    }

    if (attendance.out_time) {
      return res.status(400).json({ message: 'Already checked out today' });
    }

    attendance.out_time = out_time;
    await attendance.save();

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get All Attendance Records
// @route   GET /api/attendance
// @access  Private/Admin
const getAllAttendance = async (req, res) => {
  try {
    const query = req.user.role === 'Admin' ? {} : { user_id: req.user._id };
    const attendance = await Attendance.find(query).populate('user_id', 'name phone');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { checkIn, checkOut, getAllAttendance };
