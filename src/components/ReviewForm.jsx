import { useState } from 'react'
import './ReviewForm.css'
import config from '../config'

function ReviewForm({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    destination: '',
    rating: 5,
    title: '',
    comment: '',
    bookingId: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Vous devez être connecté pour laisser un avis')
        setLoading(false)
        return
      }

      const response = await fetch(`${config.API_URL}/api/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          destination: formData.destination,
          rating: formData.rating,
          title: formData.title,
          comment: formData.comment,
          bookingId: formData.bookingId || null
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la soumission de l\'avis')
      }

      setSuccess('Votre avis a été soumis avec succès et est en attente de modération.')
      setFormData({
        destination: '',
        rating: 5,
        title: '',
        comment: '',
        bookingId: ''
      })

      if (onSubmitSuccess) {
        onSubmitSuccess(data.review)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="review-form-container">
      <div className="review-form-header">
        <h2>Partagez votre expérience</h2>
        <p>Votre avis aidera d'autres voyageurs à faire leur choix</p>
      </div>

      <form onSubmit={handleSubmit} className="review-form">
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

        <div className="form-group">
          <label htmlFor="destination">
            Destination <span className="required">*</span>
          </label>
          <input
            type="text"
            id="destination"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            placeholder="Ex: Paris, France"
            required
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rating">
            Note <span className="required">*</span>
          </label>
          <div className="rating-selector">
            {[1, 2, 3, 4, 5].map(star => (
              <label key={star} className="star-label">
                <input
                  type="radio"
                  name="rating"
                  value={star}
                  checked={formData.rating === star}
                  onChange={handleChange}
                />
                <span className={`star ${formData.rating >= star ? 'active' : ''}`}>
                  ⭐
                </span>
              </label>
            ))}
            <span className="rating-text">{formData.rating}/5</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="title">
            Titre de votre avis <span className="required">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Résumez votre expérience en quelques mots"
            required
            maxLength="200"
            className="form-control"
          />
          <small className="form-hint">{formData.title.length}/200 caractères</small>
        </div>

        <div className="form-group">
          <label htmlFor="comment">
            Votre avis <span className="required">*</span>
          </label>
          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            placeholder="Partagez les détails de votre voyage..."
            required
            rows="6"
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="bookingId">
            Numéro de réservation (optionnel)
          </label>
          <input
            type="text"
            id="bookingId"
            name="bookingId"
            value={formData.bookingId}
            onChange={handleChange}
            placeholder="Votre numéro de réservation"
            className="form-control"
          />
        </div>

        <button
          type="submit"
          className="btn-submit-review"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Envoi en cours...
            </>
          ) : (
            <>
              <span className="btn-icon">📝</span>
              Soumettre mon avis
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default ReviewForm
