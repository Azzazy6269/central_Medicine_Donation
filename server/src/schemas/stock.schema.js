const { z } = require('zod');

const getStockQuerySchema = z.object({
  query: z.object({
    medicineName: z.string().optional(),
    city: z.string().optional(),
    storageRequirement: z.enum(['ROOM_TEMP', 'REFRIGERATED']).optional(),
    page: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 1)),
    limit: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 10)),
  }),
});

module.exports = { getStockQuerySchema };