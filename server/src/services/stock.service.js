const { prisma } = require('../../config/db');

class StockService {
  async getAllStock(queryParams) {
    const { medicineName, city, storageRequirement, page = 1, limit = 10 } = queryParams;

    const skip = (page - 1) * limit;

    const where = {
      availableQuantity: { gt: 0 },
      expirationDate: { gt: new Date() },
    };

    if (medicineName) {
      where.medicineName = { contains: medicineName };
    }
    if (city) {
      where.city = { equals: city };
    }
    if (storageRequirement) {
      where.storageRequirements = storageRequirement;
    }

    const [stocks, totalCount] = await Promise.all([
      prisma.stock.findMany({
        where,
        skip,
        take: limit,
        orderBy: { expirationDate: 'asc' },
      }),
      prisma.stock.count({ where }),
    ]);

    return {
      stocks,
      pagination: {
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        currentPage: page,
        limit,
      },
    };
  }

  async getStockSummary() {
    const totalAvailableMedicines = await prisma.stock.aggregate({
      where: {
        availableQuantity: { gt: 0 },
        expirationDate: { gt: new Date() },
      },
      _sum: { availableQuantity: true },
      _count: { id: true },
    });

    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

    const expiringSoonCount = await prisma.stock.count({
      where: {
        availableQuantity: { gt: 0 },
        expirationDate: {
          gte: new Date(),
          lte: thirtyDaysFromNow,
        },
      },
    });

    const stockByCity = await prisma.stock.groupBy({
      by: ['city'],
      where: {
        availableQuantity: { gt: 0 },
        expirationDate: { gt: new Date() },
      },
      _sum: { availableQuantity: true },
    });

    return {
      totalBatches: totalAvailableMedicines._count.id || 0,
      totalUnitsAvailable: totalAvailableMedicines._sum.availableQuantity || 0,
      expiringSoonBatches: expiringSoonCount,
      stockByCity,
    };
  }
}

module.exports = new StockService();