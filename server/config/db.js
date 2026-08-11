const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');
const mariadb = require('mariadb');

const dbUrl = process.env.DATABASE_URL;
//console.log(dbUrl)
if (!dbUrl) {
  throw new Error('DATABASE_URL is not defined in environment variables');
}

console.log('Connecting to database with URL:', dbUrl);
const pool = mariadb.createPool({
  connectionString: dbUrl,
});

const adapter = new PrismaMariaDb(pool);

const globalForPrisma = global;

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

async function connectDB() {
  try {
    await prisma.$connect();
    console.log('Database connected successfully via Prisma');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
}

module.exports = { prisma, connectDB };