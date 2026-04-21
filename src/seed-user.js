import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/user.model.js';

dotenv.config();

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/falcon');
    
    // Clear existing to ensure fresh start
    await User.deleteOne({ phone: '9633123157' });

    // Create a default admin user
    await User.create({
      name: 'Falcon Admin',
      phone: '9633123157',
      password: 'admin',
      role: 'Admin',
      salary: 0,
      status: 'Active'
    });

    console.log('Success! Created Admin User:');
    console.log('Phone: 9633123157');
    console.log('Password: admin');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding user:', error.message);
    process.exit(1);
  }
};

seedUser();
