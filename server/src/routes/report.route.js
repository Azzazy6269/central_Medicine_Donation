const express = require('express');
const router = express.Router();

const reportController = require('../controllers/report.controller');
const asyncHandler = require('../middlewares/asyncHandler');
const { authenticate, restrictTo } = require('../middlewares/auth');

router.use(authenticate);

router.get(
  '/requests-summary',
  restrictTo('ADMIN'),
  asyncHandler(reportController.getRequestSummary)
);

router.get(
  '/allocation-logs',
  restrictTo('ADMIN'),
  asyncHandler(reportController.getAllocationLogs)
);

router.get(
  '/dashboard',
  restrictTo('ADMIN'),
  asyncHandler(reportController.getDashboardSummary)
);

module.exports = router;