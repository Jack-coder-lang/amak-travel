import express from 'express';
import prisma from '../prisma.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Obtenir toutes les destinations
router.get('/', async (req, res) => {
  try {
    const destinations = await prisma.destinations.findMany({
      orderBy: [
        { rating: 'desc' },
        { name: 'asc' }
      ]
    });

    res.json({ destinations });
  } catch (error) {
    console.error('Erreur lors de la récupération des destinations:', error);
    console.error('Error details:', error.message);
    console.error('Error code:', error.code);
    res.status(500).json({
      error: 'Erreur lors de la récupération des destinations',
      details: error.message,
      code: error.code
    });
  }
});

// Obtenir les destinations en vedette
router.get('/featured', async (req, res) => {
  try {
    const destinations = await prisma.destinations.findMany({
      where: { featured: true },
      orderBy: { rating: 'desc' }
    });

    res.json({ destinations });
  } catch (error) {
    console.error('Erreur lors de la récupération des destinations en vedette:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des destinations' });
  }
});

// Créer une destination (Admin)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
  const { name, country, description, imageUrl, popularSeason, averagePrice, rating, featured } = req.body;

  try {
    const destination = await prisma.destinations.create({
      data: {
        name,
        country,
        description,
        image_url: imageUrl,
        popular_season: popularSeason,
        average_price: averagePrice,
        rating: rating || 0,
        featured: featured || false
      }
    });

    res.status(201).json({
      message: 'Destination créée avec succès',
      destination
    });
  } catch (error) {
    console.error('Erreur lors de la création de la destination:', error);
    res.status(500).json({ error: 'Erreur lors de la création de la destination' });
  }
});

// Mettre à jour une destination (Admin)
router.put('/:id', authenticateToken, isAdmin, async (req, res) => {
  const { id } = req.params;
  const { name, country, description, imageUrl, popularSeason, averagePrice, rating, featured } = req.body;

  try {
    const destination = await prisma.destinations.update({
      where: { id: parseInt(id) },
      data: {
        name,
        country,
        description,
        image_url: imageUrl,
        popular_season: popularSeason,
        average_price: averagePrice,
        rating,
        featured
      }
    });

    res.json({
      message: 'Destination mise à jour avec succès',
      destination
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Destination non trouvée' });
    }
    console.error('Erreur lors de la mise à jour de la destination:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de la destination' });
  }
});

// Supprimer une destination (Admin)
router.delete('/:id', authenticateToken, isAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.destinations.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Destination supprimée avec succès' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Destination non trouvée' });
    }
    console.error('Erreur lors de la suppression de la destination:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression de la destination' });
  }
});

export default router;
