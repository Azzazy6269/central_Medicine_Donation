class GeneticMatchingEngine {
  constructor(options = {}) {
    this.populationSize = options.populationSize || 30;
    this.generations = options.generations || 50;
    this.mutationRate = options.mutationRate || 0.1;
  }

  // 1. calculate fitness score for a given chromosome (distribution plan)
  calculateFitness(chromosome, stocksMap, requestsMap, distanceMap) {
    let totalScore = 0;

    for (const gene of chromosome) {
      const stock = stocksMap.get(gene.stockId);
      const request = requestsMap.get(gene.requestId);

      if (!stock || !request) continue;

      const routeKey = `${stock.city.toLowerCase()}_${request.hospitalCity.toLowerCase()}`;
      const distanceKm = distanceMap.get(routeKey) ?? 500;

      const distanceScore = 1 / (1 + distanceKm / 100);

      const daysToExpiry = Math.max(
        1,
        (new Date(stock.expirationDate) - new Date()) / (1000 * 60 * 60 * 24)
      );
      const expiryScore = 1 / (1 + daysToExpiry / 30);

      const fulfillmentRatio = Math.min(
        gene.allocatedQuantity / request.requestedQuantity,
        1.0
      );

      const geneFitness =
        fulfillmentRatio * 0.4 +
        distanceScore * 0.35 +
        expiryScore * 0.25;      

      totalScore += geneFitness;
    }

    const fulfilledRequestsCount = new Set(chromosome.map((g) => g.requestId)).size;
    totalScore += fulfilledRequestsCount * 2.0;

    return totalScore;
  }

  // 2. create initial population of distribution plans (chromosomes)
  generateInitialPopulation(requests, availableStocks) {
    const population = [];

    for (let i = 0; i < this.populationSize; i++) {
      const chromosome = [];
      // copy of available stocks to track remaining quantities for this chromosome
      const tempStockQuantities = new Map(availableStocks.map((s) => [s.id, s.availableQuantity]));

      for (const req of requests) {
        // look for matching stocks based on medicine name and dosage
        const matchingStocks = availableStocks.filter(
          (s) =>
            s.medicineName.toLowerCase() === req.medicineName.toLowerCase() &&
            s.dosage.toLowerCase() === req.dosage.toLowerCase() &&
            (tempStockQuantities.get(s.id) || 0) > 0
        );

        if (matchingStocks.length === 0) continue;

        // select a random stock from the matching stocks
        const randomStock = matchingStocks[Math.floor(Math.random() * matchingStocks.length)];
        const stockAvail = tempStockQuantities.get(randomStock.id);

        const allocateQty = Math.min(req.requestedQuantity, stockAvail);

        if (allocateQty > 0) {
          chromosome.push({
            requestId: req.id,
            stockId: randomStock.id,
            allocatedQuantity: allocateQty,
          });

          tempStockQuantities.set(randomStock.id, stockAvail - allocateQty);
        }
      }

      population.push(chromosome);
    }

    return population;
  }

  // 3.run genetic algorithm to find the best distribution plan
  run(requests, availableStocks, distanceMap) {
    if (!requests.length || !availableStocks.length) return [];

    const stocksMap = new Map(availableStocks.map((s) => [s.id, s]));
    const requestsMap = new Map(requests.map((r) => [r.id, r]));

    let population = this.generateInitialPopulation(requests, availableStocks);

    for (let gen = 0; gen < this.generations; gen++) {
      //evaluate Fitness Scores for the current population
      population.sort(
        (a, b) =>
          this.calculateFitness(b, stocksMap, requestsMap, distanceMap) -
          this.calculateFitness(a, stocksMap, requestsMap, distanceMap)
      );

      // keep the top half of the population for the next generation
      const halfSize = Math.floor(this.populationSize / 2);
      const newPopulation = population.slice(0, halfSize);

      // Crossover & Mutation (to generate the next generation)
      while (newPopulation.length < this.populationSize) {
        const parentA = newPopulation[Math.floor(Math.random() * halfSize)];
        const parentB = newPopulation[Math.floor(Math.random() * halfSize)];

        // Crossover
        const child = parentA.slice(0, Math.floor(parentA.length / 2)).concat(
          parentB.slice(Math.floor(parentB.length / 2))
        );

        // Mutation (modifying allocated quantities slightly)
        if (Math.random() < this.mutationRate && child.length > 0) {
          const randomIndex = Math.floor(Math.random() * child.length);
          child[randomIndex].allocatedQuantity = Math.max(
            1,
            child[randomIndex].allocatedQuantity + (Math.random() > 0.5 ? 1 : -1)
          );
        }

        newPopulation.push(child);
      }

      population = newPopulation;
    }

    // return chromosome with highest Fitness Score
    population.sort(
      (a, b) =>
        this.calculateFitness(b, stocksMap, requestsMap, distanceMap) -
        this.calculateFitness(a, stocksMap, requestsMap, distanceMap)
    );

    return population[0] || [];
  }
}

module.exports = new GeneticMatchingEngine();