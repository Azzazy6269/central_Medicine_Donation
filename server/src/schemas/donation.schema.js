const { z } = require('zod');

const createDonationSchema = z.object({
  body: z.object({
    medicineName: z.string().min(2, 'Medicine name is required with at least 2 characters'),
    dosage: z.string().min(1, 'Dosage is required'),
    quantity: z.number().int().positive('Quantity must be greater than 0'),
    expirationDate: z.string().datetime({ message: 'Invalid ISO date string (2023-01-01T00:00:00Z)' }),
    isOpened: z.boolean(),
    storageConditionOk: z.boolean(),
    storageRequirement: z.enum(['ROOM_TEMP', 'REFRIGERATED']),
    centerCity: z.string().min(2, 'Center city is required'),
  }),
});

module.exports = { createDonationSchema };