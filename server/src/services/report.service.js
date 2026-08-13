const { prisma } = require('../../config/db');

class ReportService {
  async getRequestSummary() {
    const requestsByStatus = await prisma.request.groupBy({
      by: ['status'],
      _count: { id: true },
      _sum: { requestedQuantity: true },
    });

    const statusMap = {
      PENDING: 0,
      FULFILLED: 0,
      PARTIALLY_FULFILLED: 0,
      REJECTED: 0,
    };

    let totalRequestsCount = 0;
    let totalRequestedQuantity = 0;

    requestsByStatus.forEach((item) => {
      statusMap[item.status] = item._count.id;
      totalRequestsCount += item._count.id;
      totalRequestedQuantity += item._sum.requestedQuantity || 0;
    });

    const allocationStats = await prisma.allocationLog.aggregate({
      _sum: { allocatedQuantity: true },
      _avg: { distanceKm: true },
      _count: { id: true },
    });

    const totalAllocatedQuantity = allocationStats._sum.allocatedQuantity || 0;
    const averageDistanceKm = Math.round((allocationStats._avg.distanceKm || 0) * 100) / 100;

    const fulfilledCount = statusMap.FULFILLED + statusMap.PARTIALLY_FULFILLED;
    const fulfillmentRate = totalRequestsCount > 0
      ? `${Math.round((fulfilledCount / totalRequestsCount) * 100)}%`
      : '0%';

    return {
      summary: {
        totalRequestsCount,
        totalRequestedQuantity,
        totalAllocatedQuantity,
        fulfillmentRate,
        averageDistanceKm,
      },
      statusBreakdown: statusMap,
    };
  }

  async getAllocationLogs(queryParams) {
    const page = parseInt(queryParams.page, 10) || 1;
    const limit = parseInt(queryParams.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const [logs, totalCount] = await Promise.all([
      prisma.allocationLog.findMany({
        skip,
        take: limit,
        orderBy: { allocatedAt: 'desc' },
        include: {
          request: {
            select: {
              id: true,
              medicineName: true,
              requestedQuantity: true,
              patientStatus: true,
              hospitalCity: true,
              hospital: { select: { name: true, email: true } },
            },
          },
          stock: {
            select: {
              id: true,
              medicineName: true,
              dosage: true,
              city: true,
              expirationDate: true,
            },
          },
        },
      }),
      prisma.allocationLog.count(),
    ]);

    return {
      logs,
      pagination: {
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        currentPage: page,
        limit,
      },
    };
  }

  async getFullSystemDashboard() {
    const [donationsStats, stockStats, requestSummary] = await Promise.all([
      prisma.donation.groupBy({
        by: ['status'],
        _count: { id: true },
      }),
      prisma.stock.aggregate({
        where: { availableQuantity: { gt: 0 } },
        _sum: { availableQuantity: true },
        _count: { id: true },
      }),
      this.getRequestSummary(),
    ]);

    const donationsBreakdown = { ACCEPTED: 0, REJECTED: 0 };
    donationsStats.forEach((d) => {
      donationsBreakdown[d.status] = d._count.id;
    });

    return {
      donations: {
        totalDonations: donationsBreakdown.ACCEPTED + donationsBreakdown.REJECTED,
        accepted: donationsBreakdown.ACCEPTED,
        rejected: donationsBreakdown.REJECTED,
      },
      stockStatus: {
        availableBatches: stockStats._count.id || 0,
        totalAvailableUnits: stockStats._sum.availableQuantity || 0,
      },
      requestsFulfillment: requestSummary,
    };
  }
}

module.exports = new ReportService();