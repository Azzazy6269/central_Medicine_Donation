const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../schemas/auth.schema');

// api/auth/register
router.post('/register', validate(registerSchema), asyncHandler(authController.register));

// api/auth/login
router.post('/login', validate(loginSchema), asyncHandler(authController.login));

module.exports = router;