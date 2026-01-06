import './WhyChooseUs.css'
import carteMondeIcon from '../assets/carte-du-monde.png'
import moneyIcon from '../assets/money.png'
import soutienIcon from '../assets/soutien-technique.png'
import airplanIcon from '../assets/airplan.png'
import cadeauIcon from '../assets/boite-cadeau.png'

function WhyChooseUs() {
  const features = [
    {
      icon: carteMondeIcon,
      title: 'Plus de 500 Destinations',
      description: 'Voyagez partout dans le monde avec nos partenaires internationaux',
      color: '#4ba6d9',
      stat: '180+',
      statLabel: 'Pays'
    },
    {
      icon: moneyIcon,
      title: 'Meilleurs Prix Garantis',
      description: 'Profitez des tarifs les plus compétitifs du marché',
      color: '#2d9255',
      stat: '-35%',
      statLabel: 'Économies'
    },
    {
      icon: soutienIcon,
      title: 'Réservation Sécurisée',
      description: 'Vos données et paiements sont protégés à 100%',
      color: '#313881',
      stat: '100%',
      statLabel: 'Sécurisé'
    },
    {
      icon: soutienIcon,
      title: 'Support 24/7',
      description: 'Notre équipe est disponible pour vous 24h/24 et 7j/7',
      color: '#d93d40',
      stat: '24/7',
      statLabel: 'Disponible'
    },
    {
      icon: airplanIcon,
      title: 'Confirmation Instantanée',
      description: 'Recevez vos billets immédiatement après le paiement',
      color: '#dcb941',
      stat: '<1min',
      statLabel: 'Confirmation'
    },
    {
      icon: cadeauIcon,
      title: 'Offres Exclusives',
      description: 'Accédez à des promotions réservées à nos membres',
      color: '#64bcc5',
      stat: '200+',
      statLabel: 'Offres/mois'
    }
  ]

  return (
    <section className="why-choose-us scroll-animate">
      <div className="container">
        <div className="section-header-why">
          <div className="header-badge-why">
            <span className="badge-text">Nos Avantages</span>
          </div>
          <h2 className="section-title-why">Pourquoi Nous Choisir ?</h2>
          <p className="section-subtitle-why">
            Des services d'excellence pour rendre vos voyages inoubliables
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-box"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-card-inner">
                <div className="feature-icon-wrapper" style={{ backgroundColor: `${feature.color}15` }}>
                  <div className="feature-icon" style={{ color: feature.color }}>
                    <img src={feature.icon} alt={feature.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <div className="icon-pulse" style={{ borderColor: feature.color }}></div>
                </div>

                <div className="feature-content">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>

                <div className="feature-stat">
                  <div className="stat-number" style={{ color: feature.color }}>
                    {feature.stat}
                  </div>
                  <div className="stat-label">{feature.statLabel}</div>
                </div>

                <div className="feature-hover-overlay" style={{ background: `linear-gradient(135deg, ${feature.color}15, ${feature.color}05)` }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className="why-choose-cta">
          <div className="cta-box">
            <div className="cta-content">
              <h3 className="cta-title">Prêt à découvrir le monde ?</h3>
              <p className="cta-text">Rejoignez plus de 150 000 voyageurs satisfaits</p>
            </div>
            <button className="btn-start-journey">
              Commencer mon voyage
              <span className="btn-arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
