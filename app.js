const express = require('express');
const path = require('path');

const indexRouter = require('./app_server/routes/index');

const app = express();
const PORT = 3000;

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Route for the homepage
app.use('/', indexRouter);

// Start the Express server
app.listen(PORT, function() {
  console.log(`Travlr Getaways app is running at http://localhost:${PORT}`);
});
