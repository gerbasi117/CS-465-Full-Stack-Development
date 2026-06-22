const mongoose = require('mongoose');

const travel = async function(req, res) {
  try {
    const Trip = mongoose.model('trips');
    const trips = await Trip.find({});

    res.render('travel', {
      title: 'Travlr Getaways - Travel',
      trips
    });
  } catch (err) {
    res.status(500).send('Unable to retrieve trip data.');
  }
};

module.exports = {
  travel
};
