import bcrypt from 'bcryptjs';

// Script utilitaire pour générer un hash de mot de passe
// Usage: node server/utils/hashPassword.js votre_mot_de_passe

const password = process.argv[2];

if (!password) {
  console.error('Usage: node server/utils/hashPassword.js <mot_de_passe>');
  process.exit(1);
}

async function generateHash() {
  try {
    const hash = await bcrypt.hash(password, 10);
    console.log('\n✓ Hash généré avec succès!\n');
    console.log('Mot de passe:', password);
    console.log('Hash:', hash);
    console.log('\nUtilisez ce hash dans votre base de données pour le mot de passe.\n');
  } catch (error) {
    console.error('Erreur lors de la génération du hash:', error);
    process.exit(1);
  }
}

generateHash();
