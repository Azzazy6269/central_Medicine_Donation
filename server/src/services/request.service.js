const { prisma } = require('../../config/db');
const geneticEngine = require('./genetic.service');
const HttpError = require('../../utils/httpError');

class RequestService {
  async createRequest(hospitalId, data) {
    const { medicineName, requestedQuantity, patientStatus, hospitalCity } = data;

    const hospital = await prisma.user.findUnique({ where: { id: hospitalId } });
    if (!hospital || hospital.role !== 'HOSPITAL') {
      throw new HttpError(403, 'Only approved hospitals can create requests');
    }

    const request = await prisma.request.create({
      data: {
        hospitalId,
        medicineName,
        requestedQuantity,
        patientStatus,
        hospitalCity: hospitalCity || hospital.city,
        status: 'PENDING',
      },
    });

    return request;
  }

  async triggerMatchingProcess() {
    const pendingRequests = await prisma.request.findMany({
      where: { status: 'PENDING' },
      include: { hospital: true },
    });

    if (pendingRequests.length < 10) {
      throw new HttpError(
        400,
        `Cannot run matching algorithm. Minimum 10 pending requests required (Currently: ${pendingRequests.length}).`
      );
    }

    const availableStocks = await prisma.stock.findMany({
      where: {
        availableQuantity: { gt: 0 },
        expirationDate: { gt: new Date() },
      },
    });

    if (availableStocks.length === 0) {
      return { message: 'No available stock to fulfill requests.', allocatedMatches: [] };
    }

    const hospitalCities = [...new Set(pendingRequests.map((r) => r.hospitalCity))];
    const stockCities = [...new Set(availableStocks.map((s) => s.city))];

    const distanceRecords = await prisma.distanceMatrix.findMany({
      where: {
        OR: [
          {
            fromCity: { in: stockCities },
            toCity: { in: hospitalCities },
          },
          {
            fromCity: { in: hospitalCities },
            toCity: { in: stockCities },
          },
        ],
      },
    });

    const distanceMap = new Map();
    distanceRecords.forEach((d) => {
      const key = `${d.fromCity.toLowerCase()}_${d.toCity.toLowerCase()}`;
      distanceMap.set(key, d.distanceKm);
      const reverseKey = `${d.toCity.toLowerCase()}_${d.fromCity.toLowerCase()}`;
      distanceMap.set(reverseKey, d.distanceKm);
    });

    const bestAllocationPlan = geneticEngine.run(
      pendingRequests,
      availableStocks,
      distanceMap
    );

    const appliedMatches = await prisma.$transaction(async (tx) => {
      const results = [];

      for (const match of bestAllocationPlan) {
        const stock = availableStocks.find((s) => s.id === match.stockId);
        const req = pendingRequests.find((r) => r.id === match.requestId);

        if (!stock || !req) continue;

        const routeKey = `${stock.city.toLowerCase()}_${req.hospitalCity.toLowerCase()}`;
        const actualDistance = distanceMap.get(routeKey) ?? 0;

        const stockUpdateResult = await tx.stock.updateMany({
          where: {
            id: stock.id,
            availableQuantity: { gte: match.allocatedQuantity },
          },
          data: {
            availableQuantity: { decrement: match.allocatedQuantity },
          },
        });

        if (stockUpdateResult.count === 0) {
          throw new HttpError(
            409,
            `Insufficient stock for stock ID ${stock.id} while applying allocation.`
          );
        }

        const isFullyFulfilled = match.allocatedQuantity >= req.requestedQuantity;
        await tx.request.update({
          where: { id: req.id },
          data: {
            status: isFullyFulfilled ? 'FULFILLED' : 'PARTIALLY_FULFILLED',
          },
        });

        const log = await tx.allocationLog.create({
          data: {
            requestId: req.id,
            stockId: stock.id,
            allocatedQuantity: match.allocatedQuantity,
            distanceKm: actualDistance,
          },
        });

        results.push({
          logId: log.id,
          requestId: req.id,
          medicineName: req.medicineName,
          allocatedQuantity: match.allocatedQuantity,
          fromCity: stock.city,
          toCity: req.hospitalCity,
          distanceKm: actualDistance,
        });
      }

      return results;
    });

    return {
      message: 'Genetic Matching Algorithm executed successfully',
      handledRequestsCount: new Set(bestAllocationPlan.map((m) => m.requestId)).size,
      totalAllocations: appliedMatches.length,
      allocations: appliedMatches,
    };
  }

  async getMyRequests(hospitalId) {
    return await prisma.request.findMany({
      where: { hospitalId },
      include: { allocationLogs: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}

module.exports = new RequestService();