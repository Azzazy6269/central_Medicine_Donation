require('dotenv').config();
const { prisma } = require('../config/db');
const bcrypt = require('bcryptjs');

async function main() {
  console.log('🌱 Starting Database Seeding...');

  console.log('🧹 Cleaning old data...');
  await prisma.allocationLog.deleteMany();
  await prisma.request.deleteMany();
  await prisma.stock.deleteMany();
  await prisma.donation.deleteMany();
  await prisma.distanceMatrix.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('Password123', 10);

  console.log('👥 Seeding Users...');
  const admin = await prisma.user.create({
    data: {
      name: 'System Admin',
      email: 'admin@med.com',
      password: hashedPassword,
      city: 'Cairo',
      role: 'ADMIN',
      isActive: true,
    },
  });

  const donorCairo = await prisma.user.create({
    data: {
      nationalId: '29801011234567',
      name: 'Ahmed Hassan (Donor)',
      email: 'ahmed@donor.com',
      password: hashedPassword,
      city: 'Cairo',
      role: 'DONOR',
      isActive: true,
    },
  });

  const donorAlex = await prisma.user.create({
    data: {
      nationalId: '29505051234568',
      name: 'Mona Ali (Donor)',
      email: 'mona@donor.com',
      password: hashedPassword,
      city: 'Alexandria',
      role: 'DONOR',
      isActive: true,
    },
  });

  const hospitalCairo = await prisma.user.create({
    data: {
      name: 'Cairo General Hospital',
      email: 'cairo.hospital@med.com',
      password: hashedPassword,
      city: 'Cairo',
      role: 'HOSPITAL',
      isActive: true,
    },
  });

  const hospitalAlex = await prisma.user.create({
    data: {
      name: 'Alexandria Main Hospital',
      email: 'alex.hospital@med.com',
      password: hashedPassword,
      city: 'Alexandria',
      role: 'HOSPITAL',
      isActive: true,
    },
  });

  const hospitalTanta = await prisma.user.create({
    data: {
      name: 'Tanta University Hospital',
      email: 'tanta.hospital@med.com',
      password: hashedPassword,
      city: 'Tanta',
      role: 'HOSPITAL',
      isActive: true,
    },
  });

  const hospitalMansoura = await prisma.user.create({
    data: {
      name: 'Mansoura International Hospital',
      email: 'mansoura.hospital@med.com',
      password: hashedPassword,
      city: 'Mansoura',
      role: 'HOSPITAL',
      isActive: true,
    },
  });

  console.log('🗺️ Seeding Distance Matrix...');
  await prisma.distanceMatrix.createMany({
    data: [
      { fromCity: 'Cairo', toCity: 'Cairo', distanceKm: 0 },
      { fromCity: 'Cairo', toCity: 'Alexandria', distanceKm: 220 },
      { fromCity: 'Cairo', toCity: 'Tanta', distanceKm: 90 },
      { fromCity: 'Cairo', toCity: 'Mansoura', distanceKm: 125 },
      { fromCity: 'Alexandria', toCity: 'Tanta', distanceKm: 130 },
      { fromCity: 'Alexandria', toCity: 'Mansoura', distanceKm: 200 },
      { fromCity: 'Tanta', toCity: 'Mansoura', distanceKm: 55 },
    ],
  });

  console.log('📦 Seeding Donations & Stock...');

  const stockItems = [
    {
      donorId: donorCairo.id,
      medicineName: 'Panadol Extra',
      dosage: '500mg',
      quantity: 100,
      city: 'Cairo',
      monthsToExpiry: 4,
      req: 'ROOM_TEMP',
    },
    {
      donorId: donorCairo.id,
      medicineName: 'Augmentin',
      dosage: '1g',
      quantity: 50,
      city: 'Cairo',
      monthsToExpiry: 10,
      req: 'ROOM_TEMP',
    },
    {
      donorId: donorAlex.id,
      medicineName: 'Panadol Extra',
      dosage: '500mg',
      quantity: 150,
      city: 'Alexandria',
      monthsToExpiry: 8,
      req: 'ROOM_TEMP',
    },
    {
      donorId: donorAlex.id,
      medicineName: 'Clexane',
      dosage: '4000iu',
      quantity: 40,
      city: 'Alexandria',
      monthsToExpiry: 5,
      req: 'REFRIGERATED',
    },
    {
      donorId: donorCairo.id,
      medicineName: 'Concor',
      dosage: '5mg',
      quantity: 80,
      city: 'Cairo',
      monthsToExpiry: 12,
      req: 'ROOM_TEMP',
    },
  ];

  for (const item of stockItems) {
    const expDate = new Date();
    expDate.setMonth(expDate.getMonth() + item.monthsToExpiry);

    const donation = await prisma.donation.create({
      data: {
        donorId: item.donorId,
        medicineName: item.medicineName,
        dosage: item.dosage,
        quantity: item.quantity,
        expirationDate: expDate,
        isOpened: false,
        storageConditionOk: true,
        storageRequirement: item.req,
        centerCity: item.city,
        status: 'ACCEPTED',
      },
    });

    await prisma.stock.create({
      data: {
        donationId: donation.id,
        medicineName: item.medicineName,
        dosage: item.dosage,
        availableQuantity: item.quantity,
        expirationDate: expDate,
        storageRequirements: item.req,
        city: item.city,
      },
    });
  }

  console.log('📋 Seeding 10 Pending Hospital Requests...');
  const requestsData = [
    { hospital: hospitalCairo, medicine: 'Panadol Extra', qty: 30, status: 'EMERGENCY' },
    { hospital: hospitalAlex, medicine: 'Panadol Extra', qty: 50, status: 'ROUTINE' },
    { hospital: hospitalTanta, medicine: 'Panadol Extra', qty: 40, status: 'EMERGENCY' },
    { hospital: hospitalMansoura, medicine: 'Augmentin', qty: 20, status: 'EMERGENCY' },
    { hospital: hospitalCairo, medicine: 'Augmentin', qty: 15, status: 'ROUTINE' },
    { hospital: hospitalAlex, medicine: 'Clexane', qty: 25, status: 'EMERGENCY' },
    { hospital: hospitalTanta, medicine: 'Clexane', qty: 10, status: 'ROUTINE' },
    { hospital: hospitalMansoura, medicine: 'Concor', qty: 30, status: 'ROUTINE' },
    { hospital: hospitalCairo, medicine: 'Concor', qty: 25, status: 'EMERGENCY' },
    { hospital: hospitalAlex, medicine: 'Panadol Extra', qty: 20, status: 'EMERGENCY' },
  ];

  for (const req of requestsData) {
    await prisma.request.create({
      data: {
        hospitalId: req.hospital.id,
        medicineName: req.medicine,
        requestedQuantity: req.qty,
        patientStatus: req.status,
        hospitalCity: req.hospital.city,
        status: 'PENDING',
      },
    });
  }

  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });