const trips = [
  {
    name: 'Gale Reef',
    image: 'reef1.jpg',
    length: '4 nights / 5 days',
    start: '2021-02-14',
    resort: 'Emerald Bay, 3 stars',
    perPerson: '799.00',
    description: 'Enjoy a relaxing trip to Gale Reef with beautiful beaches, clear water, and comfortable accommodations.'
  },
  {
    name: 'Dawson’s Reef',
    image: 'reef2.jpg',
    length: '4 nights / 5 days',
    start: '2021-03-15',
    resort: 'Blue Lagoon, 4 stars',
    perPerson: '1199.00',
    description: 'Experience ocean views, reef adventures, and a relaxing getaway at Dawson’s Reef.'
  },
  {
    name: 'Claire’s Reef',
    image: 'reef3.jpg',
    length: '4 nights / 5 days',
    start: '2021-06-21',
    resort: 'Coral Sands, 5 stars',
    perPerson: '1999.00',
    description: 'A premium reef getaway with excellent accommodations and unforgettable views.'
  }
];

const travel = function(req, res) {
  res.render('travel', {
    title: 'Travlr Getaways - Travel',
    trips
  });
};

module.exports = {
  travel
};
