import bcrypt from 'bcryptjs';

const password = 'Admin123?';
const hashedPassword = await bcrypt.hash(password, 10);

console.log('\n=== HASH BCRYPT GÉNÉRÉ ===\n');
console.log('Mot de passe :', password);
console.log('Hash :', hashedPassword);
console.log('\n=== REQUÊTE SQL À EXÉCUTER ===\n');
console.log(`UPDATE users SET password = '${hashedPassword}', role = 'admin' WHERE email = 'admin@amaktravel.com';`);
console.log('\n');
