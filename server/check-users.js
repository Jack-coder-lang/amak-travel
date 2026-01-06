import dotenv from 'dotenv';
import prisma from './prisma.js';

dotenv.config();

async function checkUsers() {
  try {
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
