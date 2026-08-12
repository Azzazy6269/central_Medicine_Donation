const express = require('express');
const router = express.Router();

const requestController = require('../controllers/request.controller');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { authenticate, restrictTo } = require('../middlewares/auth');
const { createRequestSchema } = require('../schemas/request.schema');

router.use(authenticate);

router.post(
  '/',
  restrictTo('HOSPITAL'),
  validate(createRequestSchema),
  asyncHandler(requestController.createRequest)
);

router.get('/my-requests', restrictTo('HOSPITAL'), asyncHandler(requestController.getMyRequests));

router.post('/run-matching', restrictTo('ADMIN'), asyncHandler(requestController.runMatching));

module.exports = router;