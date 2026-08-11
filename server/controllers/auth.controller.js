const authService = require('../services/auth.service');

class AuthController {
  async register(req, res) {
    const result = await authService.register(req.body);
    res.status(201).json({
      message: 'User registered successfully',
      data: result,
    });
  }

  async login(req, res) {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.status(200).json({
      message: 'Login successful',
      data: result,
    });
  }
}

module.exports = new AuthController();