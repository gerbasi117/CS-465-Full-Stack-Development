const express = require('express');
const router = express.Router();

const travelerController = require('../controllers/traveler');

// Home page rendered with HBS
router.get('/', function(req, res) {
  res.render('index', {
    title: 'Travlr Getaways'
  });
});

// Travel page rendered with MVC controller and HBS
router.get('/travel', travelerController.travel);

module.exports = router;
