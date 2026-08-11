const bcrypt = require('bcryptjs');
const { prisma } = require('../../config/db');
const HttpError = require('../../utils/httpError');

class AdminService {
  async createAdmin(data) {
    const { name, email, password, city } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new HttpError(400, 'User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        city,
        role: 'ADMIN',
        isActive: true,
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

    return admin;
  }

  async approveUser(userId) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    if (user.isActive) {
      throw new HttpError(400, 'User account is already active');
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { isActive: true },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
      },
    });

    return updatedUser;
  }

  async getAllUsers() {
    const users = await prisma.user.findMany({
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
    return users;
  }
}

module.exports = new AdminService();