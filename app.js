const express = require('express');
const path = require('path');
const hbs = require('hbs');
const cors = require('cors');

const indexRouter = require('./app_server/routes/index');
require('./app_api/models/db');

const apiRouter = require('./app_api/routes/index');

const app = express();
const PORT = 3000;

// Set up Handlebars view engine
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

// Serve static assets from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Register routes
app.use('/', indexRouter);

app.use('/api', apiRouter);

// Start server
app.listen(PORT, function() {
  console.log(`Travlr Getaways app is running at http://localhost:${PORT}`);
});
