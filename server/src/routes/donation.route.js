const express = require('express');
const router = express.Router();

const donationController = require('../controllers/donation.controller');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { authenticate, restrictTo } = require('../middlewares/auth');
const { createDonationSchema } = require('../schemas/donation.schema');

router.use(authenticate);

router.post(
  '/',
  restrictTo('DONOR'),
  validate(createDonationSchema),
  asyncHandler(donationController.createDonation)
);

router.get(
  '/my-donations',
  restrictTo('DONOR'),
  asyncHandler(donationController.getMyDonations)
);

module.exports = router;