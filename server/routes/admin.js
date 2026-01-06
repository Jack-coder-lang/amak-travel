import express from 'express';
import pool from '../db.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Statistiques du tableau de bord
router.get('/stats', authenticateToken, isAdmin, async (req, res) => {
  try {
    // Nombre total d'utilisateurs
    const usersCount = await pool.query('SELECT COUNT(*) FROM users');

    // Nombre total de réservations
    const bookingsCount = await pool.query('SELECT COUNT(*) FROM bookings');

    // Revenu total
    const revenue = await pool.query('SELECT SUM(price) as total FROM bookings WHERE status = $1', ['confirmed']);

    // Réservations récentes
    const recentBookings = await pool.query(
      `SELECT b.*, u.email as user_email, u.first_name as user_first_name, u.last_name as user_last_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       ORDER BY b.created_at DESC
       LIMIT 10`
    );

    res.json({
      stats: {
        totalUsers: parseInt(usersCount.rows[0].count),
        totalBookings: parseInt(bookingsCount.rows[0].count),
        totalRevenue: parseFloat(revenue.rows[0].total || 0),
        recentBookings: recentBookings.rows
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des statistiques' });
  }
});

// Obtenir tous les utilisateurs
router.get('/users', authenticateToken, isAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, email, first_name, last_name, phone, role, created_at FROM users ORDER BY created_at DESC'
    );

    res.json({ users: result.rows });
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des utilisateurs' });
  }
});

// Changer le rôle d'un utilisateur
router.patch('/users/:id/role', authenticateToken, isAdmin, async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Rôle invalide' });
  }

  try {
    const result = await pool.query(
      'UPDATE users SET role = $1 WHERE id = $2 RETURNING id, email, first_name, last_name, role',
      [role, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    res.json({
      message: 'Rôle mis à jour avec succès',
      user: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du rôle:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du rôle' });
  }
});

export default router;
