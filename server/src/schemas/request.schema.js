const { z } = require('zod');

const createRequestSchema = z.object({
  body: z.object({
    medicineName: z.string().min(2, 'Medicine name is required'),
    requestedQuantity: z.number().int().positive('Quantity must be greater than 0'),
    patientStatus: z.enum(['EMERGENCY', 'ROUTINE'], {
      errorMap: () => ({ message: 'patientStatus must be EMERGENCY or ROUTINE' }),
    }),
    hospitalCity: z.string().min(2, 'Hospital city is required'),
  }),
});

module.exports = { createRequestSchema };