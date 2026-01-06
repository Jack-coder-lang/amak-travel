import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../prisma.js';

const router = express.Router();

// Inscription
router.post('/register', async (req, res) => {
  const { email, password, firstName, lastName, phone } = req.body;

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.users.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé.' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur avec Prisma
    const user = await prisma.users.create({
      data: {
        email,
        password: hashedPassword,
        first_name: firstName,
        last_name: lastName,
        phone: phone || null,
        role: 'user'
      },
      select: {
        id: true,
        email: true,
        first_name: true,
        last_name: true,
        role: true
      }
    });

    // Créer le token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Inscription réussie',
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    res.status(500).json({ error: 'Erreur lors de l\'inscription' });
  }
});

// Connexion
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Basic validation for request body
    if (!email || !password) {
      console.log('❌ [LOGIN] Missing email or password in request body');
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    console.log('🔐 [LOGIN] Tentative de connexion pour:', email);

    // Trouver l'utilisateur avec Prisma
    const user = await prisma.users.findUnique({
      where: { email }
    });

    console.log('👤 [LOGIN] Utilisateur trouvé:', user ? 'OUI' : 'NON');

    if (!user) {
      console.log('❌ [LOGIN] Utilisateur non trouvé');
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    console.log('🔍 [LOGIN] Vérification du mot de passe...');
    // Vérifier le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);

    console.log('✓ [LOGIN] Mot de passe valide:', validPassword ? 'OUI' : 'NON');

    if (!validPassword) {
      console.log('❌ [LOGIN] Mot de passe incorrect');
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    console.log('🔑 [LOGIN] Création du token JWT...');
    // Créer le token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('✅ [LOGIN] Connexion réussie pour:', email);

    res.json({
      message: 'Connexion réussie',
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role
      }
    });
  } catch (error) {
    console.error('❌ [LOGIN] Erreur lors de la connexion:', error);
    console.error('❌ [LOGIN] Stack:', error.stack);
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
});

// Vérification du token
router.get('/verify', async (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token manquant' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Récupérer l'utilisateur avec Prisma
    const user = await prisma.users.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        first_name: true,
        last_name: true,
        role: true
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role
      }
    });
  } catch (error) {
    res.status(403).json({ error: 'Token invalide' });
  }
});

export default router;
