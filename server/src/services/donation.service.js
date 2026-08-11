const { prisma } = require('../../config/db');
const emailService = require('./email.service');
const HttpError = require('../../utils/httpError');

class DonationService {
  async createDonation(donorId, data) {
    const {
      medicineName,
      dosage,
      quantity,
      expirationDate,
      isOpened,
      storageConditionOk,
      storageRequirement,
      centerCity,
    } = data;

    const donor = await prisma.user.findUnique({ where: { id: donorId } });
    if (!donor) {
      throw new HttpError(404, 'Donor not found');
    }

    const rejectionReasons = [];
    const expDate = new Date(expirationDate);

    const sixMonthsFromNow = new Date();
    sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);

    if (expDate < sixMonthsFromNow) {
      rejectionReasons.push('Medicine expiration date is less than 6 months away.');
    }
    if (isOpened) {
      rejectionReasons.push('Medicine packaging is opened.');
    }
    if (!storageConditionOk) {
      rejectionReasons.push('Storage conditions were inappropriate.');
    }

    const isAccepted = rejectionReasons.length === 0;

    return await prisma.$transaction(async (tx) => {
      const donation = await tx.donation.create({
        data: {
          donorId,
          medicineName,
          dosage,
          quantity,
          expirationDate: expDate,
          isOpened,
          storageConditionOk,
          storageRequirement,
          centerCity,
          status: isAccepted ? 'ACCEPTED' : 'REJECTED',
          rejectionReason: isAccepted ? null : rejectionReasons.join(' | '),
        },
      });

      if (isAccepted) {
        await tx.stock.create({
          data: {
            donationId: donation.id,
            medicineName,
            dosage,
            availableQuantity: quantity,
            expirationDate: expDate,
            storageRequirements: storageRequirement,
            city: centerCity,
          },
        });
      } else {
        emailService
          .sendRejectionEmail({
            toEmail: donor.email,
            donorName: donor.name,
            medicineName,
            reasons: rejectionReasons,
          })
          .catch((err) => console.error('Failed to send rejection email:', err.message));
      }

      return {
        donation,
        status: donation.status,
        rejectionReasons: isAccepted ? null : rejectionReasons,
      };
    });
  }

  async getMyDonations(donorId) {
    return await prisma.donation.findMany({
      where: { donorId },
      orderBy: { createdAt: 'desc' },
    });
  }
}

module.exports = new DonationService();