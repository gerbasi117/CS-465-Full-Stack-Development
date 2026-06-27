require('../models/db');

const mongoose = require('mongoose');
const User = mongoose.model('users');

const seedAdmin = async () => {
  try {
    await User.deleteOne({ email: 'admin@travlr.com' });

    const admin = new User({
      name: 'Travlr Admin',
      email: 'admin@travlr.com'
    });

    admin.setPassword('Password123!');

    await admin.save();

    console.log('Seeded admin user: admin@travlr.com / Password123!');
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
    console.log('Mongoose disconnected');
  }
};

seedAdmin();
