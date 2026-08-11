const { z } = require('zod');


// 1. Create Admin Schema
const createAdminSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    city: z.string().min(2, 'City is required'),
  }),
});

// 2. Approve User Schema
const approveUserSchema = z.object({
  params: z.object({
    userId: z.string().uuid('Invalid user ID format'),
  }),
});

module.exports = {
  createAdminSchema,
  approveUserSchema,
};