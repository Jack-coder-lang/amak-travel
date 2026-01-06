import { useState } from 'react'
import './FlightSearch.css'
import airplanIcon from '../assets/airplan.png'
import moneyIcon from '../assets/money.png'
import soutienIcon from '../assets/soutien-technique.png'

function FlightSearch({ onSearch }) {
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    passengers: 1,
    tripType: 'round-trip'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(formData)
  }

  return (
    <div className="flight-search">
      <div className="search-container">
        <h2>Rechercher un vol</h2>
        <form onSubmit={handleSubmit} className="search-form">
          <div className="trip-type-selector">
            <label className={formData.tripType === 'round-trip' ? 'active' : ''}>
              <input
                type="radio"
                name="tripType"
                value="round-trip"
                checked={formData.tripType === 'round-trip'}
                onChange={handleChange}
              />
              Aller-retour
            </label>
            <label className={formData.tripType === 'one-way' ? 'active' : ''}>
              <input
                type="radio"
                name="tripType"
                value="one-way"
                checked={formData.tripType === 'one-way'}
                onChange={handleChange}
              />
              Aller simple
            </label>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="from">
                <span className="icon"><img src={airplanIcon} alt="Avion" style={{ width: '1.2em', height: '1.2em', objectFit: 'contain', verticalAlign: 'middle' }} /></span>
                Départ de
              </label>
              <input
                type="text"
                id="from"
                name="from"
                value={formData.from}
                onChange={handleChange}
                placeholder="Paris (CDG)"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="to">
                <span className="icon"><img src={airplanIcon} alt="Avion" style={{ width: '1.2em', height: '1.2em', objectFit: 'contain', verticalAlign: 'middle' }} /></span>
                Destination
              </label>
              <input
                type="text"
                id="to"
                name="to"
                value={formData.to}
                onChange={handleChange}
                placeholder="New York (JFK)"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="departDate">
                <span className="icon">📅</span>
                Date de départ
              </label>
              <input
                type="date"
                id="departDate"
                name="departDate"
                value={formData.departDate}
                onChange={handleChange}
                required
              />
            </div>

            {formData.tripType === 'round-trip' && (
              <div className="form-group">
                <label htmlFor="returnDate">
                  <span className="icon">📅</span>
                  Date de retour
                </label>
                <input
                  type="date"
                  id="returnDate"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="passengers">
                <span className="icon">👥</span>
                Passagers
              </label>
              <select
                id="passengers"
                name="passengers"
                value={formData.passengers}
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Passager' : 'Passagers'}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn-search">
            Rechercher des vols
          </button>
        </form>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon"><img src={moneyIcon} alt="Argent" style={{ width: '2.5em', height: '2.5em', objectFit: 'contain' }} /></div>
          <h3>Meilleurs prix</h3>
          <p>Comparez les prix de centaines de compagnies aériennes</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><img src={soutienIcon} alt="Sécurité" style={{ width: '2.5em', height: '2.5em', objectFit: 'contain' }} /></div>
          <h3>Paiement sécurisé</h3>
          <p>Vos données sont protégées par cryptage SSL</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><img src={airplanIcon} alt="Rapidité" style={{ width: '2.5em', height: '2.5em', objectFit: 'contain' }} /></div>
          <h3>Confirmation rapide</h3>
          <p>Recevez votre billet immédiatement par email</p>
        </div>
      </div>
    </div>
  )
}

export default FlightSearch
