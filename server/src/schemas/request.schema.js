const { z } = require('zod');

const createRequestSchema = z.object({
  body: z.object({
    medicineName: z.string().min(2, 'Medicine name is required'),
    dosage: z.string().min(1, 'Dosage is required'),
    requestedQuantity: z.number().int().positive('Quantity must be greater than 0'),
    urgency: z.enum(['CRITICAL', 'HIGH', 'NORMAL'], {
      errorMap: () => ({ message: 'Urgency must be CRITICAL, HIGH, or NORMAL' }),
    }),
  }),
});

module.exports = { createRequestSchema };