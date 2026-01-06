import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

// Configuration de production
const DATABASE_URL = "mysql://amaktra1_travel_admin:TestPass123!@amaktravelagency.com:3306/amaktra1_travel_agency";
const JWT_SECRET = "votre_secret_jwt_super_securise_changez_moi";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: DATABASE_URL
    }
  }
});

async function checkUsers() {
  try {
    console.log('Connexion à la base de données de production...\n');

    const users = await prisma.users.findMany({
      select: {
        id: true,
        email: true,
        first_name: true,
        last_name: true,
        role: true
      }
    });

    console.log('=== UTILISATEURS DANS LA BASE DE DONNÉES ===\n');
    users.forEach(user => {
      console.log(`ID: ${user.id}`);
      console.log(`Email: ${user.email}`);
      console.log(`Nom: ${user.first_name} ${user.last_name}`);
      console.log(`Rôle: ${user.role}`);
      console.log('---');
    });

    console.log(`\nTotal: ${users.length} utilisateur(s)`);
  } catch (error) {
    console.error('Erreur:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

checkUsers();
