const rateLimit = require('express-rate-limit');

const limiter = rateLimit.default || rateLimit;

const rateLimiter = limiter({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: {
        message: 'Too many requests. Please try again later.'
    }
  },
});

module.exports = rateLimiter;