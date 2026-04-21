import User from '../models/user.model.js';
import Attendance from '../models/attendance.model.js';

// @desc    Seed initial data
// @route   POST /api/seed
// @access  Public (Only for development)
const seedData = async (req, res) => {
  try {
    // Clear existing
    await User.deleteMany({});
    await Attendance.deleteMany({});

    // Create Admin
    const admin = await User.create({
      name: 'Falcon Admin',
      phone: '0000',
      password: 'admin',
      role: 'Admin',
      salary: 0,
      status: 'Active'
    });

    // Create Workers
    const workers = await User.create([
      { name: 'John Doe', phone: '1111', password: 'user', role: 'User', salary: 4500, status: 'Active' },
      { name: 'Ahmed Ali', phone: '2222', password: 'user', role: 'User', salary: 5000, status: 'Active' },
      { name: 'Robert Smith', phone: '3333', password: 'user', role: 'User', salary: 4200, status: 'Inactive' }
    ]);

    // Create some attendance
    const date = new Date().toISOString().split('T')[0];
    await Attendance.create([
      { user_id: workers[0]._id, date, in_time: '08:00', out_time: '17:00' },
      { user_id: workers[1]._id, date, in_time: '08:30', out_time: null }
    ]);

    res.json({ message: 'Success! Seeded Admin (0000/admin) and Workers (1111, 2222, 3333 / user)', admin, workers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { seedData };
