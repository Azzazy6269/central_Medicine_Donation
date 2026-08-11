const express = require('express');
const router = express.Router();

const stockController = require('../controllers/stock.controller');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { authenticate,restrictTo } = require('../middlewares/auth');
const { getStockQuerySchema } = require('../schemas/stock.schema');

router.use(authenticate);

router.get('/summary', restrictTo('ADMIN'), asyncHandler(stockController.getStockSummary));

router.get('/', restrictTo('ADMIN'), validate(getStockQuerySchema), asyncHandler(stockController.getAllStock));

module.exports = router;