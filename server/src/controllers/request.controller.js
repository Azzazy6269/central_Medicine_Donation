const requestService = require('../services/request.service');

class RequestController {
  async createRequest(req, res) {
    const request = await requestService.createRequest(req.user.userId, req.body);
    res.status(201).json({
      message: 'Medicine request created successfully',
      data: request,
    });
  }

  async runMatching(req, res) {
    const result = await requestService.triggerMatchingProcess();
    res.status(200).json({
      message: result.message,
      data: result,
    });
  }

  async getMyRequests(req, res) {
    const requests = await requestService.getMyRequests(req.user.userId);
    res.status(200).json({
      message: 'Requests retrieved successfully',
      data: requests,
    });
  }
}

module.exports = new RequestController();