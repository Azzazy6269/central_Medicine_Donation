const express = require('express');
const router = express.Router();

const adminController = require('../controllers/admin.controller');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { authenticate, restrictTo } = require('../middlewares/auth');
const { createAdminSchema, approveUserSchema } = require('../schemas/admin.schema');

router.use(authenticate, restrictTo('ADMIN'));

// api/admin/create-admin
router.post('/create-admin', validate(createAdminSchema), asyncHandler(adminController.createAdmin));

// api/admin/approve-user/:userId
router.patch('/approve-user/:userId', validate(approveUserSchema), asyncHandler(adminController.approveUser));

// api/admin/get-all-users
router.get('/get-all-users', asyncHandler(adminController.getAllUsers));

module.exports = router;