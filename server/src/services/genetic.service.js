class GeneticMatchingEngine {
  constructor(options = {}) {
    this.populationSize = options.populationSize || 40;
    this.generations = options.generations || 60;
    this.mutationRate = options.mutationRate || 0.15;
  }

  repairChromosome(chromosome, availableStocks, requests) {
    const stockLimits = new Map(availableStocks.map((s) => [s.id, s.availableQuantity]));
    const requestLimits = new Map(requests.map((r) => [r.id, r.requestedQuantity]));

    const repaired = [];

    for (const gene of chromosome) {
      const currentStockAvail = stockLimits.get(gene.stockId) || 0;
      const currentReqNeeded = requestLimits.get(gene.requestId) || 0;

      if (currentStockAvail <= 0 || currentReqNeeded <= 0) continue;

      const maxPossible = Math.min(gene.allocatedQuantity, currentStockAvail, currentReqNeeded);

      if (maxPossible > 0) {
        repaired.push({
          requestId: gene.requestId,
          stockId: gene.stockId,
          allocatedQuantity: maxPossible,
        });

        stockLimits.set(gene.stockId, currentStockAvail - maxPossible);
        requestLimits.set(gene.requestId, currentReqNeeded - maxPossible);
      }
    }

    return repaired;
  }

  // Fitness Score
  calculateFitness(chromosome, stocksMap, requestsMap, distanceMap) {
    let totalScore = 0;

    for (const gene of chromosome) {
      const stock = stocksMap.get(gene.stockId);
      const request = requestsMap.get(gene.requestId);

      if (!stock || !request) continue;

      const stockCity = (stock.city || '').toLowerCase();
      const hospitalCity = (request.hospitalCity || '').toLowerCase();
      const routeKey = `${stockCity}_${hospitalCity}`;
      const distanceKm = distanceMap.get(routeKey) ?? 500;
      const distanceScore = 1 / (1 + distanceKm / 50);

      const daysToExpiry = Math.max(
        1,
        (new Date(stock.expirationDate) - new Date()) / (1000 * 60 * 60 * 24)
      );
      const expiryScore = 1 / (1 + daysToExpiry / 30);

      const fulfillmentRatio = Math.min(gene.allocatedQuantity / request.requestedQuantity, 1.0);

      const geneFitness =
        fulfillmentRatio * 0.4 +
        distanceScore * 0.35 +
        expiryScore * 0.25;

      totalScore += geneFitness;
    }

    const fulfilledRequestsCount = new Set(chromosome.map((g) => g.requestId)).size;
    totalScore += fulfilledRequestsCount * 3.0;

    return totalScore;
  }

  generateInitialPopulation(requests, availableStocks) {
    const population = [];

    for (let i = 0; i < this.populationSize; i++) {
      let chromosome = [];
      const tempStockQuantities = new Map(availableStocks.map((s) => [s.id, s.availableQuantity]));
      const tempRequestQuantities = new Map(requests.map((r) => [r.id, r.requestedQuantity]));

      const shuffledRequests = [...requests].sort(() => Math.random() - 0.5);

      for (const req of shuffledRequests) {
        let needed = tempRequestQuantities.get(req.id);

        let matchingStocks = availableStocks
          .filter(
            (s) =>
              s.medicineName?.toLowerCase() === req.medicineName?.toLowerCase() &&
              (tempStockQuantities.get(s.id) || 0) > 0
          )
          .sort(() => Math.random() - 0.5);

        for (const stock of matchingStocks) {
          if (needed <= 0) break;

          const stockAvail = tempStockQuantities.get(stock.id) || 0;
          if (stockAvail <= 0) continue;

          const allocateQty = Math.min(needed, stockAvail);

          if (allocateQty > 0) {
            chromosome.push({
              requestId: req.id,
              stockId: stock.id,
              allocatedQuantity: allocateQty,
            });

            needed -= allocateQty;
            tempStockQuantities.set(stock.id, stockAvail - allocateQty);
            tempRequestQuantities.set(req.id, needed);
          }
        }
      }

      chromosome = this.repairChromosome(chromosome, availableStocks, requests);
      population.push(chromosome);
    }

    return population;
  }

  run(requests, availableStocks, distanceMap) {
    if (!requests.length || !availableStocks.length) return [];

    const stocksMap = new Map(availableStocks.map((s) => [s.id, s]));
    const requestsMap = new Map(requests.map((r) => [r.id, r]));

    let population = this.generateInitialPopulation(requests, availableStocks);

    for (let gen = 0; gen < this.generations; gen++) {
      population.sort(
        (a, b) =>
          this.calculateFitness(b, stocksMap, requestsMap, distanceMap) -
          this.calculateFitness(a, stocksMap, requestsMap, distanceMap)
      );

      const halfSize = Math.floor(this.populationSize / 2);
      const newPopulation = population.slice(0, halfSize);

      while (newPopulation.length < this.populationSize) {
        const parentA = newPopulation[Math.floor(Math.random() * halfSize)];
        const parentB = newPopulation[Math.floor(Math.random() * halfSize)];

        // Crossover
        let child = (parentA || [])
          .slice(0, Math.floor((parentA || []).length / 2))
          .concat((parentB || []).slice(Math.floor((parentB || []).length / 2)));

        // Mutation
        if (Math.random() < this.mutationRate && child.length > 0) {
          const randomIndex = Math.floor(Math.random() * child.length);
          child[randomIndex].allocatedQuantity += Math.random() > 0.5 ? 2 : -2;
          if (child[randomIndex].allocatedQuantity <= 0) {
            child[randomIndex].allocatedQuantity = 1;
          }
        }

        child = this.repairChromosome(child, availableStocks, requests);

        newPopulation.push(child);
      }

      population = newPopulation;
    }

    population.sort(
      (a, b) =>
        this.calculateFitness(b, stocksMap, requestsMap, distanceMap) -
        this.calculateFitness(a, stocksMap, requestsMap, distanceMap)
    );

    return population[0] || [];
  }
}

module.exports = new GeneticMatchingEngine();