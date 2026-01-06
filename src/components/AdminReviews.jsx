import { useState, useEffect } from 'react'
import './AdminReviews.css'
import config from '../config'

function AdminReviews() {
  const [pendingReviews, setPendingReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchPendingReviews()
  }, [])

  const fetchPendingReviews = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Vous devez être connecté en tant qu\'administrateur')
        setLoading(false)
        return
      }

      const response = await fetch(`${config.API_URL}/api/reviews/admin/pending`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors du chargement des avis')
      }

      setPendingReviews(data.reviews)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (reviewId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${config.API_URL}/api/reviews/${reviewId}/approve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'approbation')
      }

      setSuccess('Avis approuvé avec succès')
      setPendingReviews(prev => prev.filter(review => review.id !== reviewId))

      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleReject = async (reviewId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${config.API_URL}/api/reviews/${reviewId}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors du rejet')
      }

      setSuccess('Avis rejeté')
      setPendingReviews(prev => prev.filter(review => review.id !== reviewId))

      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.message)
    }
  }

  const renderStars = (rating) => {
    return '⭐'.repeat(rating)
  }

  if (loading) {
    return (
      <div className="admin-reviews-loading">
        <div className="spinner-large"></div>
        <p>Chargement des avis en attente...</p>
      </div>
    )
  }

  return (
    <div className="admin-reviews-container">
      <div className="admin-reviews-header">
        <h1>Modération des avis</h1>
        <div className="pending-count">
          <span className="count-badge">{pendingReviews.length}</span>
          <span className="count-label">Avis en attente</span>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span className="alert-icon">⚠️</span>
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          <span className="alert-icon">✅</span>
          {success}
        </div>
      )}

      {pendingReviews.length === 0 ? (
        <div className="no-pending">
          <span className="no-pending-icon">✅</span>
          <h2>Aucun avis en attente</h2>
          <p>Tous les avis ont été modérés</p>
        </div>
      ) : (
        <div className="admin-reviews-list">
          {pendingReviews.map((review) => (
            <div key={review.id} className="admin-review-card">
              <div className="review-status-badge">
                <span className="status-icon">⏳</span>
                En attente de modération
              </div>

              <div className="review-header">
                <div className="user-info">
                  <div className="user-avatar">
                    {review.users.first_name[0]}{review.users.last_name[0]}
                  </div>
                  <div className="user-details">
                    <h3>{review.users.first_name} {review.users.last_name}</h3>
                    <p className="user-email">{review.users.email}</p>
                    <p className="review-date">
                      {new Date(review.created_at).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                <div className="review-rating-admin">
                  <div className="stars">{renderStars(review.rating)}</div>
                  <div className="rating-value">{review.rating}/5</div>
                </div>
              </div>

              <div className="review-destination-admin">
                <span className="destination-icon">📍</span>
                <span className="destination-name">{review.destination}</span>
              </div>

              <div className="review-content">
                <h4 className="review-title-admin">{review.title}</h4>
                <p className="review-comment-admin">{review.comment}</p>
              </div>

              {review.booking_id && (
                <div className="booking-reference">
                  <span className="booking-icon">🎫</span>
                  Réservation #{review.booking_id}
                </div>
              )}

              <div className="admin-actions">
                <button
                  className="btn-approve"
                  onClick={() => handleApprove(review.id)}
                >
                  <span className="btn-icon">✅</span>
                  Approuver
                </button>
                <button
                  className="btn-reject"
                  onClick={() => handleReject(review.id)}
                >
                  <span className="btn-icon">❌</span>
                  Rejeter
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminReviews
