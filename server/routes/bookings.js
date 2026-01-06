import express from 'express';
import pool from '../db.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Créer une réservation
router.post('/', authenticateToken, async (req, res) => {
  const {
    flightNumber,
    departureCity,
    arrivalCity,
    departureDate,
    returnDate,
    passengerFirstName,
    passengerLastName,
    passengerEmail,
    passengerPhone,
    price
  } = req.body;

  try {
    // Générer un numéro de réservation unique
    const bookingNumber = 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();

    const [result] = await pool.query(
      `INSERT INTO bookings (
        user_id, booking_number, flight_number, departure_city, arrival_city,
        departure_date, return_date, passenger_first_name, passenger_last_name,
        passenger_email, passenger_phone, price, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id, bookingNumber, flightNumber, departureCity, arrivalCity,
        departureDate, returnDate, passengerFirstName, passengerLastName,
        passengerEmail, passengerPhone, price, 'confirmed'
      ]
    );

    // Récupérer la réservation créée
    const [bookings] = await pool.query('SELECT * FROM bookings WHERE id = ?', [result.insertId]);

    res.status(201).json({
      message: 'Réservation créée avec succès',
      booking: bookings[0]
    });
  } catch (error) {
    console.error('Erreur lors de la création de la réservation:', error);
    res.status(500).json({ error: 'Erreur lors de la création de la réservation' });
  }
});

// Obtenir les réservations de l'utilisateur connecté
router.get('/my-bookings', authenticateToken, async (req, res) => {
  try {
    const [bookings] = await pool.query(
      'SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({ bookings });
  } catch (error) {
    console.error('Erreur lors de la récupération des réservations:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des réservations' });
  }
});

// Obtenir toutes les réservations (Admin)
router.get('/all', authenticateToken, isAdmin, async (req, res) => {
  try {
    const [bookings] = await pool.query(
      `SELECT b.*, u.email as user_email, u.first_name as user_first_name, u.last_name as user_last_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       ORDER BY b.created_at DESC`
    );

    res.json({ bookings });
  } catch (error) {
    console.error('Erreur lors de la récupération des réservations:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des réservations' });
  }
});

// Annuler une réservation
router.patch('/:id/cancel', authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query(
      'UPDATE bookings SET status = ? WHERE id = ? AND user_id = ?',
      ['cancelled', id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Réservation non trouvée' });
    }

    // Récupérer la réservation mise à jour
    const [bookings] = await pool.query('SELECT * FROM bookings WHERE id = ?', [id]);

    res.json({
      message: 'Réservation annulée avec succès',
      booking: bookings[0]
    });
  } catch (error) {
    console.error('Erreur lors de l\'annulation de la réservation:', error);
    res.status(500).json({ error: 'Erreur lors de l\'annulation de la réservation' });
  }
});

export default router;
