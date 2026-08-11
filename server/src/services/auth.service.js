const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prisma } = require('../../config/db');
const HttpError = require('../../utils/httpError');

function generateToken(userId, role) {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

class AuthService {
  async register(data) {
    const { name, email, password, city, nationalId, role } = data;

    if (role === 'ADMIN') {
      throw new HttpError(400, 'Cannot self-register as Admin.');
    }

    if (role === 'DONOR' && (!nationalId || nationalId.length !== 14)) {
        throw new HttpError(400, 'National ID is required for DONOR registration');
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new HttpError(400, 'Email already in use.');
    }

    if (role === 'DONOR' && nationalId) {
        const existingNationalId = await prisma.user.findUnique({ where: { nationalId } });
        if (existingNationalId) {
          throw new HttpError(400, 'User with this National ID already exists');
        }
    }
      
    const isActive = role === 'DONOR'; 

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        city,
        nationalId: role === 'DONOR' ? nationalId : null,
        role: role,
        isActive,
      },
      select: {
        id: true,
        name: true,
        email: true,
        city: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    return { user };
  }

  async login(email, password) {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new HttpError(401, 'Invalid email or password');
    }

    if (!user.isActive) {
      throw new HttpError(
        403,
        'Your account is pending admin approval. Please contact system administrator.'
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new HttpError(401, 'Invalid email or password');
    }

    const token = generateToken(user.id, user.role);

    const { password: _, ...userWithoutPassword } = user;

    return { user: userWithoutPassword, token };
  }

}

module.exports = new AuthService();