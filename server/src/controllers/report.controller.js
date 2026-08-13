const reportService = require('../services/report.service');

class ReportController {
  async getRequestSummary(req, res) {
    const summary = await reportService.getRequestSummary();
    res.status(200).json({
      message: 'Request summary retrieved successfully',
      data: summary,
    });
  }

  async getAllocationLogs(req, res) {
    const logs = await reportService.getAllocationLogs(req.query);
    res.status(200).json({
      message: 'Allocation logs retrieved successfully',
      data: logs,
    });
  }

  async getDashboardSummary(req, res) {
    const dashboard = await reportService.getFullSystemDashboard();
    res.status(200).json({
      message: 'Full dashboard overview retrieved successfully',
      data: dashboard,
    });
  }
}

module.exports = new ReportController();