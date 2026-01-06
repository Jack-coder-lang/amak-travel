import bcrypt from 'bcryptjs';
import prisma from '../prisma.js';
import dotenv from 'dotenv';

dotenv.config();

// Script pour créer un compte administrateur
// Usage: node server/utils/createAdmin.js

async function createAdmin() {
  const email = 'admin@travelagency.com';
  const password = 'Admin123!'; // Mot de passe par défaut
  const firstName = 'Admin';
  const lastName = 'Travel Agency';

  try {
    // Vérifier si l'admin existe déjà
    const existingAdmin = await prisma.users.findUnique({
      where: { email }
    });

    if (existingAdmin) {
      console.log('\n⚠️  Un compte administrateur existe déjà avec cet email.\n');

      // Mettre à jour le mot de passe
      const hashedPassword = await bcrypt.hash(password, 10);

      await prisma.users.update({
        where: { email },
        data: { password: hashedPassword, role: 'admin' }
      });

      console.log('✓ Mot de passe mis à jour avec succès!\n');
      console.log('Email:', email);
      console.log('Mot de passe:', password);
      console.log('\n⚠️  IMPORTANT: Changez ce mot de passe après votre première connexion!\n');
    } else {
      // Créer un nouveau compte admin
      const hashedPassword = await bcrypt.hash(password, 10);

      await prisma.users.create({
        data: {
          email,
          password: hashedPassword,
          first_name: firstName,
          last_name: lastName,
          role: 'admin'
        }
      });

      console.log('\n✓ Compte administrateur créé avec succès!\n');
      console.log('Email:', email);
      console.log('Mot de passe:', password);
      console.log('\n⚠️  IMPORTANT: Changez ce mot de passe après votre première connexion!\n');
    }

    await prisma.$disconnect();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Erreur lors de la création du compte administrateur:', error.message);
    console.error('\nAssurez-vous que:');
    console.error('1. PostgreSQL est en cours d\'exécution');
    console.error('2. La base de données "travel_agency" existe');
    console.error('3. Les tables ont été créées (voir server/database.sql)');
    console.error('4. Le fichier .env est configuré correctement\n');
    await prisma.$disconnect();
    process.exit(1);
  }
}

createAdmin();
