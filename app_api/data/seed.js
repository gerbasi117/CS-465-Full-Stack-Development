const mongoose = require('mongoose');
const trips = require('./trips.json');

require('../models/db');

const Trip = mongoose.model('trips');

const seedDatabase = async () => {
  try {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
    console.log(`Seeded ${trips.length} trips`);
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
