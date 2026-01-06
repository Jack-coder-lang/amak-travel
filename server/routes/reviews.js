import express from 'express';
import prisma from '../prisma.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/reviews - Récupérer tous les avis approuvés (public)
router.get('/', async (req, res) => {
  try {
    const { limit = 10, offset = 0, rating, destination } = req.query;

    const where = { status: 'approved' };

    if (rating) {
      where.rating = parseInt(rating);
    }

    if (destination) {
      where.destination = { contains: destination, mode: 'insensitive' };
    }

    const reviews = await prisma.reviews.findMany({
      where,
      include: {
        users: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true
          }
        }
      },
      orderBy: { created_at: 'desc' },
      take: parseInt(limit),
      skip: parseInt(offset)
    });

    const total = await prisma.reviews.count({ where });

    res.json({
      success: true,
      reviews: reviews.map(review => ({
        id: review.id,
        destination: review.destination,
        rating: review.rating,
        title: review.title,
        comment: review.comment,
        createdAt: review.created_at,
        user: {
          name: `${review.users.first_name} ${review.users.last_name}`,
          initials: `${review.users.first_name[0]}${review.users.last_name[0]}`
        }
      })),
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: parseInt(offset) + parseInt(limit) < total
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des avis:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// GET /api/reviews/stats - Statistiques des avis (public)
router.get('/stats', async (req, res) => {
  try {
    const stats = await prisma.reviews.groupBy({
      by: ['rating'],
      where: { status: 'approved' },
      _count: { rating: true }
    });

    const total = await prisma.reviews.count({ where: { status: 'approved' } });

    const average = await prisma.reviews.aggregate({
      where: { status: 'approved' },
      _avg: { rating: true }
    });

    res.json({
      success: true,
      stats: {
        total,
        average: average._avg.rating ? parseFloat(average._avg.rating.toFixed(1)) : 0,
        distribution: stats.reduce((acc, curr) => {
          acc[curr.rating] = curr._count.rating;
          return acc;
        }, {})
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/reviews - Créer un nouvel avis (authentifié)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { destination, rating, title, comment, bookingId } = req.body;

    // Validation
    if (!destination || !rating || !title || !comment) {
      return res.status(400).json({ error: 'Tous les champs sont requis' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'La note doit être entre 1 et 5' });
    }

    // Vérifier si l'utilisateur a déjà laissé un avis pour ce voyage
    if (bookingId) {
      const existingReview = await prisma.reviews.findFirst({
        where: {
          user_id: req.user.id,
          booking_id: bookingId
        }
      });

      if (existingReview) {
        return res.status(400).json({ error: 'Vous avez déjà laissé un avis pour ce voyage' });
      }
    }

    const review = await prisma.reviews.create({
      data: {
        user_id: req.user.id,
        booking_id: bookingId || null,
        destination,
        rating,
        title,
        comment,
        status: 'pending' // En attente de modération
      }
    });

    res.status(201).json({
      success: true,
      message: 'Votre avis a été soumis et est en attente de modération',
      review: {
        id: review.id,
        destination: review.destination,
        rating: review.rating,
        title: review.title,
        comment: review.comment,
        status: review.status
      }
    });
  } catch (error) {
    console.error('Erreur lors de la création de l\'avis:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// GET /api/reviews/my-reviews - Mes avis (authentifié)
router.get('/my-reviews', authenticateToken, async (req, res) => {
  try {
    const reviews = await prisma.reviews.findMany({
      where: { user_id: req.user.id },
      orderBy: { created_at: 'desc' }
    });

    res.json({
      success: true,
      reviews
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des avis:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// PUT /api/reviews/:id - Modifier un avis (authentifié, propriétaire seulement)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, title, comment } = req.body;

    // Vérifier que l'avis appartient à l'utilisateur
    const review = await prisma.reviews.findUnique({
      where: { id: parseInt(id) }
    });

    if (!review) {
      return res.status(404).json({ error: 'Avis non trouvé' });
    }

    if (review.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Non autorisé' });
    }

    const updatedReview = await prisma.reviews.update({
      where: { id: parseInt(id) },
      data: {
        rating: rating || review.rating,
        title: title || review.title,
        comment: comment || review.comment,
        status: 'pending' // Remettre en attente de modération
      }
    });

    res.json({
      success: true,
      message: 'Avis modifié avec succès',
      review: updatedReview
    });
  } catch (error) {
    console.error('Erreur lors de la modification de l\'avis:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// DELETE /api/reviews/:id - Supprimer un avis (authentifié, propriétaire ou admin)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const review = await prisma.reviews.findUnique({
      where: { id: parseInt(id) }
    });

    if (!review) {
      return res.status(404).json({ error: 'Avis non trouvé' });
    }

    // Vérifier que l'utilisateur est le propriétaire ou un admin
    if (review.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Non autorisé' });
    }

    await prisma.reviews.delete({
      where: { id: parseInt(id) }
    });

    res.json({
      success: true,
      message: 'Avis supprimé avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'avis:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// GET /api/reviews/pending - Avis en attente de modération (admin seulement)
router.get('/admin/pending', requireAdmin, async (req, res) => {
  try {
    const reviews = await prisma.reviews.findMany({
      where: { status: 'pending' },
      include: {
        users: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true
          }
        }
      },
      orderBy: { created_at: 'desc' }
    });

    res.json({
      success: true,
      reviews
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des avis en attente:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// PUT /api/reviews/:id/approve - Approuver un avis (admin seulement)
router.put('/:id/approve', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const review = await prisma.reviews.update({
      where: { id: parseInt(id) },
      data: {
        status: 'approved',
        approved_by: req.user.id,
        approved_at: new Date()
      }
    });

    res.json({
      success: true,
      message: 'Avis approuvé',
      review
    });
  } catch (error) {
    console.error('Erreur lors de l\'approbation de l\'avis:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// PUT /api/reviews/:id/reject - Rejeter un avis (admin seulement)
router.put('/:id/reject', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const review = await prisma.reviews.update({
      where: { id: parseInt(id) },
      data: {
        status: 'rejected',
        approved_by: req.user.id,
        approved_at: new Date()
      }
    });

    res.json({
      success: true,
      message: 'Avis rejeté',
      review
    });
  } catch (error) {
    console.error('Erreur lors du rejet de l\'avis:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

export default router;
