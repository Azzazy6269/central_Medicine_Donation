const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { xss } = require('express-xss-sanitizer');
const hpp = require('hpp');

const errorHandler = require('./middlewares/errorHandler');
const HttpError = require('./utils/httpError');
const limiter = require('./middlewares/rateLimiter');

const app = express();

app.use(limiter)
app.use(helmet.default());
//console.log(typeof helmet);
//console.log(helmet);
//console.log(helmet.default);
//console.log(typeof helmet.default);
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


app.use((req, res, next) => {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
});
app.use(errorHandler);

module.exports = app;


const dotenv = require('dotenv');
dotenv.config();


const PORT = process.env.PORT || 1234;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});