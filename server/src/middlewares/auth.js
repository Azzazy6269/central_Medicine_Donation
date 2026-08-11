const jwt = require('jsonwebtoken');
const HttpError = require('../../utils/httpError');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Unauthorized: No token provided'));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_key');
    req.user = decoded; 
    next();
  } catch (error) {
    return next(new HttpError(401, 'Unauthorized: Invalid or expired token'));
  }
}

function restrictTo(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new HttpError(403, 'Forbidden: You do not have permission to access this route'));
    }
    next();
  };
}

module.exports = { authenticate, restrictTo };