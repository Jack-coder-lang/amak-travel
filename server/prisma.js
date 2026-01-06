// Import compatible ESM/CommonJS pour Vercel
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import dotenv from 'dotenv';

dotenv.config();

// Prisma Client pour MySQL - Configuration Prisma 6
// DATABASE_URL doit être défini dans les variables d'environnement
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

export default prisma;
