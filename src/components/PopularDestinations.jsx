import { useNavigate } from 'react-router-dom'
import './PopularDestinations.css'

function PopularDestinations() {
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
      name: 'Maldives',
      country: 'Océan Indien',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
      description: 'Plages paradisiaques et eaux cristallines',
      price: '1 200€',
      badge: 'Tendance',
      rating: 4.9,
      duration: '7-14 jours'
    },
    {
      name: 'Santorini',
      country: 'Grèce',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80',
      description: 'Couchers de soleil magiques sur la mer Égée',
      price: '850€',
      badge: 'Coup de cœur',
      rating: 4.8,
      duration: '5-7 jours'
    },
    {
      name: 'Dubaï',
      country: 'Émirats Arabes Unis',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
      description: 'Luxe et modernité au cœur du désert',
      price: '950€',
      badge: 'Nouveau',
      rating: 4.7,
      duration: '4-6 jours'
    },
    {
      name: 'Islande',
      country: 'Europe du Nord',
      image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=600&q=80',
      description: 'Aurores boréales et paysages lunaires',
      price: '1 100€',
      badge: 'Aventure',
      rating: 4.9,
      duration: '6-10 jours'
    },
    {
      name: 'Marrakech',
      country: 'Maroc',
      image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=600&q=80',
      description: 'Magie des souks et palais orientaux',
      price: '450€',
      badge: 'Promo -25%',
      rating: 4.6,
      duration: '3-5 jours'
    },
    {
      name: 'Bali',
      country: 'Indonésie',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
      description: 'Temples mystiques et rizières en terrasses',
      price: '980€',
      badge: 'Populaire',
      rating: 4.8,
      duration: '8-12 jours'
    }
  ]

  return (
    <section className="popular-destinations scroll-animate">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Top Destinations</div>
          <h2 className="section-title">Voyages Tendance 2025</h2>
          <p className="section-subtitle">Découvrez les destinations les plus prisées de l'année</p>
        </div>

        <div className="destinations-trending-grid">
          {destinations.map((dest, index) => (
            <div key={index} className="trending-card">
              <div className="trending-image-wrapper">
                <img src={dest.image} alt={dest.name} className="trending-image" />
                <div className="trending-badge">{dest.badge}</div>
                <div className="trending-overlay">
                  <button className="btn-book-now" onClick={handleBooking}>Réserver</button>
                </div>
              </div>

              <div className="trending-content">
                <div className="trending-header">
                  <div className="trending-location">
                    <h3 className="trending-name">{dest.name}</h3>
                    <p className="trending-country">{dest.country}</p>
                  </div>
                </div>

                <p className="trending-description">{dest.description}</p>

                <div className="trending-footer">
                  <div className="trending-info">
                    <span className="info-text">{dest.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="section-cta">
          <button className="btn-view-all">
            Voir toutes les destinations
            <span className="arrow-icon">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default PopularDestinations
