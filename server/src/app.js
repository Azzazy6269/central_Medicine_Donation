const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { xss } = require('express-xss-sanitizer');
const hpp = require('hpp');
const authRoutes = require('./routes/auth.route');
const adminRoutes = require('./routes/admin.route');
const donationRoutes = require('./routes/donation.route');
const stockRoutes = require('./routes/stock.route');
const requestRoutes = require('./routes/request.route');
const reportRoutes = require('./routes/report.route');

const errorHandler = require('./middlewares/errorHandler');
const HttpError = require('../utils/httpError');
const limiter = require('./middlewares/rateLimiter');


const app = express();

app.use(limiter)
app.use(helmet.default());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));

if (process.env.NODE_ENV === 'development') {
  console.log('Running in development mode');
  app.use(morgan('dev'));
} else {
  console.log('Running in production mode');
  app.use(morgan('combined'));
}

app.use(express.json());
app.use(xss());
app.use(hpp());

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/donation', donationRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/reports', reportRoutes);
app.use((req, res, next) => {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
});
app.use(errorHandler);


module.exports = app;