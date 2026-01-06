import { useState, useEffect } from 'react'
import './ReviewsList.css'
import config from '../config'

function ReviewsList() {
  const [reviews, setReviews] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    rating: '',
    destination: '',
    limit: 10,
    offset: 0
  })

  useEffect(() => {
    fetchReviews()
    fetchStats()
  }, [filters])

  const fetchReviews = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.rating) params.append('rating', filters.rating)
      if (filters.destination) params.append('destination', filters.destination)
      params.append('limit', filters.limit)
      params.append('offset', filters.offset)

      const response = await fetch(`${config.API_URL}/api/reviews?${params}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors du chargement des avis')
      }

      setReviews(data.reviews)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch(`${config.API_URL}/api/reviews/stats`)
      const data = await response.json()

      if (response.ok) {
        setStats(data.stats)
      }
    } catch (err) {
      console.error('Erreur lors du chargement des statistiques:', err)
    }
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value,
      offset: 0 // Reset offset when filter changes
    }))
  }

  const renderStars = (rating) => {
    return '⭐'.repeat(rating)
  }

  if (loading) {
    return (
      <div className="reviews-loading">
        <div className="spinner-large"></div>
        <p>Chargement des avis...</p>
      </div>
    )
  }

  return (
    <div className="reviews-list-container">
      <div className="reviews-header">
        <div className="header-content">
          <h2>Avis de nos voyageurs</h2>
          <p>Découvrez ce que nos clients pensent de nos services</p>
        </div>

        {stats && (
          <div className="reviews-stats">
            <div className="stat-card">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Avis</div>
            </div>
            <div className="stat-card highlight">
              <div className="stat-number">{stats.average}</div>
              <div className="stat-label">Moyenne</div>
              <div className="stat-stars">{renderStars(Math.round(stats.average))}</div>
            </div>
          </div>
        )}
      </div>

      <div className="reviews-filters">
        <div className="filter-group">
          <label htmlFor="rating">Filtrer par note</label>
          <select
            id="rating"
            name="rating"
            value={filters.rating}
            onChange={handleFilterChange}
            className="filter-select"
          >
            <option value="">Toutes les notes</option>
            <option value="5">⭐⭐⭐⭐⭐ (5 étoiles)</option>
            <option value="4">⭐⭐⭐⭐ (4 étoiles)</option>
            <option value="3">⭐⭐⭐ (3 étoiles)</option>
            <option value="2">⭐⭐ (2 étoiles)</option>
            <option value="1">⭐ (1 étoile)</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="destination">Filtrer par destination</label>
          <input
            type="text"
            id="destination"
            name="destination"
            value={filters.destination}
            onChange={handleFilterChange}
            placeholder="Ex: Paris, Tokyo..."
            className="filter-input"
          />
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span className="alert-icon">⚠️</span>
          {error}
        </div>
      )}

      <div className="reviews-grid">
        {reviews.length === 0 ? (
          <div className="no-reviews">
            <span className="no-reviews-icon">📝</span>
            <p>Aucun avis trouvé pour ces critères</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.user.initials}
                  </div>
                  <div className="reviewer-details">
                    <h4>{review.user.name}</h4>
                    <p className="review-date">
                      {new Date(review.createdAt).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                <div className="review-rating">
                  {renderStars(review.rating)}
                </div>
              </div>

              <div className="review-destination">
                <span className="destination-icon">📍</span>
                {review.destination}
              </div>

              <h3 className="review-title">{review.title}</h3>
              <p className="review-comment">{review.comment}</p>

              <div className="review-footer">
                <button className="btn-helpful">
                  👍 Utile
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {reviews.length > 0 && (
        <div className="reviews-pagination">
          <button
            className="btn-pagination"
            onClick={() => setFilters(prev => ({ ...prev, offset: Math.max(0, prev.offset - prev.limit) }))}
            disabled={filters.offset === 0}
          >
            ← Précédent
          </button>
          <button
            className="btn-pagination"
            onClick={() => setFilters(prev => ({ ...prev, offset: prev.offset + prev.limit }))}
          >
            Suivant →
          </button>
        </div>
      )}
    </div>
  )
}

export default ReviewsList
