require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const cors = require('cors');
const passport = require('passport');
require('./app_api/config/passport');

// Initialize MongoDB connection
require('./app_api/models/db');

const app = express();
const PORT = 3000;

// Enable CORS for Angular admin application
app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure Handlebars
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register header and footer partials
hbs.registerPartials(
    path.join(__dirname, 'app_server', 'views', 'partials')
);

// Serve static files (CSS, images, JavaScript)
app.use(express.static(path.join(__dirname, 'public')));
app.use(passport.initialize());

// Import MVC routes
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

const apiRouter = require('./app_api/routes/index');

// Register routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

// Start the server
app.listen(PORT, () => {
    console.log(`Travlr Getaways running at http://localhost:${PORT}`);
});
