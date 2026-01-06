import { useNavigate } from 'react-router-dom'
import './Destinations.css'

function Destinations() {
  const navigate = useNavigate()

  const handleBooking = () => {
    navigate('/')
    setTimeout(() => {
      const widgetSection = document.querySelector('.flight-search-section')
      if (widgetSection) {
        widgetSection.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 100)
  }
  const destinations = [
    {
      name: 'Paris',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      description: 'La Ville Lumière et ses monuments emblématiques',
      travelers: '2.5M',
      rating: 4.9,
      trending: 'hot'
    },
    {
      name: 'Tokyo',
      country: 'Japon',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
      description: 'Tradition millénaire et technologie futuriste',
      travelers: '1.8M',
      rating: 4.8,
      trending: 'new'
    },
    {
      name: 'New York',
      country: 'États-Unis',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
      description: 'La ville qui ne dort jamais',
      travelers: '3.2M',
      rating: 4.7,
      trending: 'popular'
    },
    {
      name: 'Bali',
      country: 'Indonésie',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      description: 'Paradis tropical et temples mystiques',
      travelers: '1.5M',
      rating: 4.9,
      trending: 'hot'
    },
    {
      name: 'Dubaï',
      country: 'Émirats Arabes Unis',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      description: 'Luxe absolu et gratte-ciels vertigineux',
      travelers: '2.1M',
      rating: 4.6,
      trending: 'luxury'
    },
    {
      name: 'Rome',
      country: 'Italie',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
      description: 'Histoire antique et dolce vita',
      travelers: '1.9M',
      rating: 4.8,
      trending: 'culture'
    }
  ]

  const getTrendingBadge = (type) => {
    const badges = {
      hot: { text: 'Très Demandé', color: '#d93d40' },
      new: { text: 'Nouveau', color: '#2d9255' },
      popular: { text: 'Populaire', color: '#f8ea23' },
      luxury: { text: 'Luxe', color: '#dcb941' },
      culture: { text: 'Culture', color: '#4ba6d9' }
    }
    return badges[type] || badges.popular
  }

  return (
    <section className="destinations-section scroll-animate">
      <div className="container">
        <div className="section-header">
          <div className="header-top">
            <span className="section-tag">Explorer le monde</span>
            <div className="header-line"></div>
          </div>
          <h2 className="section-title">Destinations Tendance</h2>
          <p className="section-subtitle">Découvrez les endroits les plus populaires du moment</p>
        </div>

        <div className="destinations-grid">
          {destinations.map((dest, index) => {
            const badge = getTrendingBadge(dest.trending)
            return (
              <div
                key={index}
                className="destination-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-inner">
                  <div className="destination-image" style={{ backgroundImage: `url(${dest.image})` }}>
                    <div className="trending-badge" style={{ background: badge.color }}>
                      {badge.text}
                    </div>
                    <div className="destination-overlay">
                      <button className="btn-explore" onClick={handleBooking}>
                        <span>Réserver</span>
                        <span className="btn-icon">→</span>
                      </button>
                    </div>
                  </div>

                  <div className="destination-info">
                    <div className="info-header">
                      <div className="location">
                        <h3>{dest.name}</h3>
                        <p className="destination-country">{dest.country}</p>
                      </div>
                    </div>

                    <p className="destination-description">{dest.description}</p>

                    <div className="destination-stats">
                      <div className="stat-item">
                        <span className="stat-text">{dest.travelers} voyageurs</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="destinations-cta">
          <p className="cta-text">Envie d'explorer plus de destinations ?</p>
          <button className="btn-all-destinations">
            Voir toutes nos destinations
            <span className="arrow-animated">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Destinations
