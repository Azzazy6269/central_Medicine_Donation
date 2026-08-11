const donationService = require('../services/donation.service');

class DonationController {
  async createDonation(req, res) {
    const result = await donationService.createDonation(req.user.userId, req.body);
    
    const statusCode = result.status === 'ACCEPTED' ? 201 : 200;
    res.status(statusCode).json({
      message: result.status === 'ACCEPTED' 
        ? 'Donation accepted and added to stock' 
        : 'Donation rejected. Notification sent to donor',
      data: result,
    });
  }

  async getMyDonations(req, res) {
    const donations = await donationService.getMyDonations(req.user.userId);
    res.status(200).json({
      message: 'Donations retrieved successfully',
      data: donations,
    });
  }
}

module.exports = new DonationController();