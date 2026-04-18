const path = require('path');
const mongoose = require('mongoose');
const User = require('./models/user');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for admin creation...');

    const email = 'admin@quickcart.com';
    const password = 'adminpassword123';

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      console.log('Admin user already exists.');
      process.exit();
    }

    const admin = new User({
      name: 'Admin User',
      email: email,
      password: password,
      role: 1 // 1 for Admin
    });

    await admin.save();
    console.log('Admin user created successfully!');
    console.log('--- Credentials ---');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('-------------------');

    process.exit();
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
};

createAdmin();
