import { useState } from 'react'
import './BookingForm.css'

function BookingForm({ flight, onBooking, onBack }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    passportNumber: '',
    nationality: '',
    specialRequests: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Effacer l'erreur lorsque l'utilisateur modifie le champ
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est requis'
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Le nom est requis'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email invalide'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis'
    }
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'La date de naissance est requise'
    }
    if (!formData.passportNumber.trim()) {
      newErrors.passportNumber = 'Le numéro de passeport est requis'
    }
    if (!formData.nationality.trim()) {
      newErrors.nationality = 'La nationalité est requise'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (validateForm()) {
      // En production, cela appellerait votre backend PHP avec rwdGate
      // const response = await fetch('http://localhost/backend/api.php?action=booking', {
      //   method: 'POST',
      //   body: JSON.stringify({ ...formData, flight })
      // })

      onBooking(formData)
    }
  }

  return (
    <div className="booking-form">
      <button onClick={onBack} className="btn-back">
        ← Retour aux résultats
      </button>

      <div className="booking-container">
        <div className="booking-summary">
          <h2>Récapitulatif du vol</h2>
          <div className="summary-card">
            <div className="summary-row">
              <span className="label">Compagnie:</span>
              <span className="value">{flight.airline}</span>
            </div>
            <div className="summary-row">
              <span className="label">Vol:</span>
              <span className="value">{flight.flightNumber}</span>
            </div>
            <div className="summary-row">
              <span className="label">Itinéraire:</span>
              <span className="value">{flight.from} → {flight.to}</span>
            </div>
            <div className="summary-row">
              <span className="label">Départ:</span>
              <span className="value">{flight.departTime}</span>
            </div>
            <div className="summary-row">
              <span className="label">Arrivée:</span>
              <span className="value">{flight.arriveTime}</span>
            </div>
            <div className="summary-row">
              <span className="label">Durée:</span>
              <span className="value">{flight.duration}</span>
            </div>
            <div className="summary-row">
              <span className="label">Classe:</span>
              <span className="value">{flight.class}</span>
            </div>
            <div className="summary-row total">
              <span className="label">Prix total:</span>
              <span className="value">{flight.price}€</span>
            </div>
          </div>
        </div>

        <div className="passenger-form">
          <h2>Informations du passager</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">Prénom *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? 'error' : ''}
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Nom *</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? 'error' : ''}
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Téléphone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="dateOfBirth">Date de naissance *</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className={errors.dateOfBirth ? 'error' : ''}
                />
                {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="nationality">Nationalité *</label>
                <input
                  type="text"
                  id="nationality"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  placeholder="France"
                  className={errors.nationality ? 'error' : ''}
                />
                {errors.nationality && <span className="error-message">{errors.nationality}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="passportNumber">Numéro de passeport *</label>
              <input
                type="text"
                id="passportNumber"
                name="passportNumber"
                value={formData.passportNumber}
                onChange={handleChange}
                className={errors.passportNumber ? 'error' : ''}
              />
              {errors.passportNumber && <span className="error-message">{errors.passportNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="specialRequests">Demandes spéciales (optionnel)</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="4"
                placeholder="Repas spéciaux, assistance mobilité, etc."
              ></textarea>
            </div>

            <button type="submit" className="btn-confirm">
              Confirmer la réservation
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BookingForm
