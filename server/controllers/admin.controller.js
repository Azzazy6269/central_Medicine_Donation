const adminService = require('../services/admin.service');

class AdminController {
  async createAdmin(req, res) {
    const result = await adminService.createAdmin(req.body);
    res.status(201).json({
      message: 'Admin created successfully',
      data: result,
    });
  }

  async approveUser(req, res) {
    const { userId } = req.params;
    const result = await adminService.approveUser(userId);
    res.status(200).json({
      message: 'User account approved successfully',
      data: result,
    });
  }

  async getAllUsers(req, res) {
    const result = await adminService.getAllUsers();
    res.status(200).json({
      message: 'Users retrieved successfully',
      data: result,
    });
  }
}

module.exports = new AdminController();