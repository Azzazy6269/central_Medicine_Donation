const stockService = require('../services/stock.service');

class StockController {
  async getAllStock(req, res) {
    const result = await stockService.getAllStock(req.query);
    res.status(200).json({
      message: 'Stock retrieved successfully',
      data: result,
    });
  }

  async getStockSummary(req, res) {
    const summary = await stockService.getStockSummary();
    res.status(200).json({
      message: 'Stock summary retrieved successfully',
      data: summary,
    });
  }
}

module.exports = new StockController();