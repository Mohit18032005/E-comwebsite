import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../../config/database";

const JWT_SECRET = process.env.JWT_SECRET || "your_super_secret_key";
const JWT_EXPIRES_IN = process.env.JWT_ACCESS_EXPIRY || "15m";

export const hashPassword = async (password: string) => {
  return await bcrypt.hash(password, 12);
};

export const comparePassword = async (password: string, hash: string) => {
  return await bcrypt.compare(password, hash);
};

export const generateToken = (userId: string, role: string) => {
  return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const register = async (data: any) => {
  const { email, password, name } = data;
  const passwordHash = await hashPassword(password);
  
  return await prisma.user.create({
    data: {
      email,
      name,
      passwordHash,
    },
  });
};

export const findByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};
