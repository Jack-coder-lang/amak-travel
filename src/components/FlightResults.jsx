import { useState, useEffect } from 'react'
import './FlightResults.css'

function FlightResults({ searchData, onSelectFlight, onBackToSearch }) {
  const [flights, setFlights] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Simulation de l'appel API avec rwdGate
    const fetchFlights = async () => {
      try {
        setLoading(true)
        // En production, cela appellerait votre backend PHP avec rwdGate
        // const response = await fetch('http://localhost/backend/api.php?action=search', {
        //   method: 'POST',
        //   body: JSON.stringify(searchData)
        // })

        // Simulation de données pour la démonstration
        await new Promise(resolve => setTimeout(resolve, 1500))

        const mockFlights = [
          {
            id: 1,
            flightNumber: 'AF1234',
            airline: 'Air France',
            from: searchData.from,
            to: searchData.to,
            departTime: '08:30',
            arriveTime: '14:45',
            duration: '8h 15m',
            price: 450,
            stops: 0,
            class: 'Économique'
          },
          {
            id: 2,
            flightNumber: 'LH5678',
            airline: 'Lufthansa',
            from: searchData.from,
            to: searchData.to,
            departTime: '10:15',
            arriveTime: '16:30',
            duration: '8h 15m',
            price: 520,
            stops: 1,
            class: 'Économique'
          },
          {
            id: 3,
            flightNumber: 'BA9012',
            airline: 'British Airways',
            from: searchData.from,
            to: searchData.to,
            departTime: '12:00',
            arriveTime: '18:20',
            duration: '8h 20m',
            price: 380,
            stops: 0,
            class: 'Économique'
          },
          {
            id: 4,
            flightNumber: 'AF2468',
            airline: 'Air France',
            from: searchData.from,
            to: searchData.to,
            departTime: '15:45',
            arriveTime: '22:10',
            duration: '8h 25m',
            price: 690,
            stops: 0,
            class: 'Business'
          },
          {
            id: 5,
            flightNumber: 'DL3579',
            airline: 'Delta Airlines',
            from: searchData.from,
            to: searchData.to,
            departTime: '18:30',
            arriveTime: '00:55',
            duration: '8h 25m',
            price: 425,
            stops: 0,
            class: 'Économique'
          }
        ]

        setFlights(mockFlights)
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }

    fetchFlights()
  }, [searchData])

  if (loading) {
    return (
      <div className="flight-results">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Recherche des meilleurs vols pour vous...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flight-results">
        <div className="error-container">
          <p>Erreur lors de la recherche: {error}</p>
          <button onClick={onBackToSearch} className="btn-secondary">
            Retour à la recherche
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flight-results">
      <div className="results-header">
        <button onClick={onBackToSearch} className="btn-back">
          ← Modifier la recherche
        </button>
        <h2>Vols de {searchData.from} à {searchData.to}</h2>
        <p>{flights.length} vols trouvés</p>
      </div>

      <div className="results-container">
        {flights.map(flight => (
          <div key={flight.id} className="flight-card">
            <div className="flight-header">
              <div className="airline-info">
                <h3>{flight.airline}</h3>
                <span className="flight-number">{flight.flightNumber}</span>
              </div>
              <div className="flight-class">{flight.class}</div>
            </div>

            <div className="flight-details">
              <div className="time-info">
                <div className="time-point">
                  <div className="time">{flight.departTime}</div>
                  <div className="location">{flight.from}</div>
                </div>

                <div className="flight-path">
                  <div className="duration">{flight.duration}</div>
                  <div className="path-line">
                    <div className="path-dot"></div>
                    <div className="path-track"></div>
                    <div className="path-dot"></div>
                  </div>
                  <div className="stops">
                    {flight.stops === 0 ? 'Direct' : `${flight.stops} escale${flight.stops > 1 ? 's' : ''}`}
                  </div>
                </div>

                <div className="time-point">
                  <div className="time">{flight.arriveTime}</div>
                  <div className="location">{flight.to}</div>
                </div>
              </div>

              <div className="flight-actions">
                <div className="price-info">
                  <div className="price">{flight.price}€</div>
                  <div className="price-label">par personne</div>
                </div>
                <button
                  onClick={() => onSelectFlight(flight)}
                  className="btn-select"
                >
                  Sélectionner
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FlightResults
