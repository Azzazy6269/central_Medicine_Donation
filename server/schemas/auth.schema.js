const { z } = require('zod');

// 1. Register Schema (DONOR or HOSPITAL)
const registerSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    city: z.string().min(2, 'City is required'),
    role: z.enum(['DONOR', 'HOSPITAL'], {
      errorMap: () => ({ message: 'Role must be either DONOR or HOSPITAL' }),
    }),
    nationalId: z.string().optional(),
  }),
});

// 2. Login Schema
const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().required('Password is required'),
  }),
});

// 3. Create Admin Schema
const createAdminSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    city: z.string().min(2, 'City is required'),
  }),
});

// 4. Approve User Schema
const approveUserSchema = z.object({
  params: z.object({
    userId: z.string().uuid('Invalid user ID format'),
  }),
});

module.exports = {
  registerSchema,
  loginSchema,
  createAdminSchema,
  approveUserSchema,
};