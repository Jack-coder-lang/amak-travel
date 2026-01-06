import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './DestinationDetails.css'

function DestinationDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedImage, setSelectedImage] = useState(0)

  // Données des destinations (à synchroniser avec vos composants)
  const destinationsData = {
    'paris': {
      name: 'Paris',
      country: 'France',
      mainImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80',
        'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1200&q=80',
        'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200&q=80',
        'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=1200&q=80'
      ],
      description: 'La Ville Lumière vous accueille avec ses monuments emblématiques, sa gastronomie raffinée et son art de vivre unique.',
      longDescription: 'Paris, capitale de la France, est une destination incontournable qui mêle histoire, culture et modernité. Flânez le long des Champs-Élysées, admirez la Tour Eiffel illuminée, découvrez les trésors du Louvre et perdez-vous dans les ruelles de Montmartre. Chaque quartier de Paris révèle son charme unique, des cafés parisiens aux boulangeries artisanales, en passant par les jardins romantiques et les bateaux-mouches sur la Seine.',
      rating: 4.9,
      travelers: '2.5M',
      duration: '3-7 jours',
      bestSeason: 'Avril - Octobre',
      language: 'Français',
      currency: 'Euro (€)',
      timezone: 'UTC+1',
      attractions: [
        {
          name: 'Tour Eiffel',
          description: 'Monument emblématique de Paris',
          icon: '🗼'
        },
        {
          name: 'Musée du Louvre',
          description: 'Le plus grand musée d\'art au monde',
          icon: '🎨'
        },
        {
          name: 'Arc de Triomphe',
          description: 'Monument historique sur les Champs-Élysées',
          icon: '🏛️'
        },
        {
          name: 'Notre-Dame',
          description: 'Cathédrale gothique historique',
          icon: '⛪'
        },
        {
          name: 'Sacré-Cœur',
          description: 'Basilique sur la butte Montmartre',
          icon: '🏰'
        },
        {
          name: 'Versailles',
          description: 'Château royal majestueux',
          icon: '👑'
        }
      ],
      activities: [
        'Croisière sur la Seine',
        'Dégustation de vins',
        'Shopping dans le Marais',
        'Spectacle au Moulin Rouge',
        'Visite des catacombes',
        'Pique-nique au Luxembourg'
      ],
      included: [
        'Vol aller-retour',
        'Hôtel 4 étoiles',
        'Petit-déjeuner',
        'Transfert aéroport',
        'Guide francophone',
        'Assurance voyage'
      ],
      notIncluded: [
        'Repas du midi et soir',
        'Entrées aux monuments',
        'Dépenses personnelles',
        'Pourboires'
      ]
    },
    'tokyo': {
      name: 'Tokyo',
      country: 'Japon',
      mainImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=80',
        'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200&q=80',
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
        'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=1200&q=80'
      ],
      description: 'Découvrez la fascinante fusion entre tradition millénaire et technologie futuriste dans la capitale japonaise.',
      longDescription: 'Tokyo est une métropole vibrante où les temples ancestraux côtoient les gratte-ciels ultramodernes. Explorez les quartiers animés de Shibuya et Shinjuku, découvrez la sérénité des jardins traditionnels, savourez la gastronomie raffinée japonaise et plongez dans la culture pop à Akihabara.',
      rating: 4.8,
      travelers: '1.8M',
      duration: '5-10 jours',
      bestSeason: 'Mars - Mai, Sept - Nov',
      language: 'Japonais',
      currency: 'Yen (¥)',
      timezone: 'UTC+9',
      attractions: [
        { name: 'Mont Fuji', description: 'Volcan sacré emblématique', icon: '🗻' },
        { name: 'Senso-ji', description: 'Temple bouddhiste ancien', icon: '⛩️' },
        { name: 'Shibuya Crossing', description: 'Carrefour le plus fréquenté', icon: '🚶' },
        { name: 'Palais Impérial', description: 'Résidence de l\'empereur', icon: '🏯' },
        { name: 'Akihabara', description: 'Quartier de l\'électronique', icon: '🎮' },
        { name: 'Tokyo Skytree', description: 'Tour d\'observation', icon: '🌆' }
      ],
      activities: [
        'Cérémonie du thé',
        'Visite d\'un onsen',
        'Dégustation de sushi',
        'Karaoke japonais',
        'Shopping à Harajuku',
        'Observation des cerisiers'
      ],
      included: [
        'Vol aller-retour',
        'Hôtel 4 étoiles',
        'Petit-déjeuner japonais',
        'JR Pass 7 jours',
        'Guide francophone',
        'Assurance voyage'
      ],
      notIncluded: [
        'Repas du midi et soir',
        'Entrées aux sites',
        'Achats personnels',
        'Pourboires'
      ]
    },
    'maldives': {
      name: 'Maldives',
      country: 'Océan Indien',
      mainImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
        'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80',
        'https://images.unsplash.com/photo-1589197331516-7e25f85a23c1?w=1200&q=80',
        'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=1200&q=80'
      ],
      description: 'Plages paradisiaques aux eaux cristallines, parfait pour une escapade romantique ou des vacances de rêve.',
      longDescription: 'Les Maldives sont un archipel de rêve composé de 1 200 îles coralliennes. Eau turquoise, plages de sable blanc, bungalows sur pilotis et fonds marins exceptionnels vous attendent. C\'est la destination idéale pour la plongée, le snorkeling et la détente absolue.',
      rating: 4.9,
      travelers: '800K',
      duration: '7-14 jours',
      bestSeason: 'Nov - Avril',
      language: 'Dhivehi, Anglais',
      currency: 'Rufiyaa (MVR)',
      timezone: 'UTC+5',
      attractions: [
        { name: 'Atolls', description: 'Îles paradisiaques', icon: '🏝️' },
        { name: 'Récifs coralliens', description: 'Plongée exceptionnelle', icon: '🐠' },
        { name: 'Bungalows sur l\'eau', description: 'Hébergement de luxe', icon: '🛖' },
        { name: 'Plages privées', description: 'Sable blanc immaculé', icon: '🏖️' },
        { name: 'Spa marin', description: 'Soins relaxants', icon: '💆' },
        { name: 'Excursions dauphins', description: 'Observation marine', icon: '🐬' }
      ],
      activities: [
        'Plongée sous-marine',
        'Snorkeling',
        'Pêche au gros',
        'Spa & massage',
        'Excursion en bateau',
        'Dîner romantique'
      ],
      included: [
        'Vol aller-retour',
        'Resort 5 étoiles',
        'Pension complète',
        'Transfert en hydravion',
        'Activités nautiques',
        'Assurance voyage'
      ],
      notIncluded: [
        'Boissons alcoolisées',
        'Excursions premium',
        'Spa & soins',
        'Pourboires'
      ]
    }
  }

  const destination = destinationsData[id] || destinationsData['paris']

  return (
    <div className="destination-details-page">
      <Header />

      {/* Hero Section */}
      <div className="destination-hero">
        <div className="hero-image-container">
          <img src={destination.images[selectedImage]} alt={destination.name} className="hero-main-image" />
          <div className="hero-overlay">
            <div className="hero-content">
              <div className="breadcrumb">
                <span onClick={() => navigate('/')}>Accueil</span>
                <span className="separator">→</span>
                <span onClick={() => navigate('/#destinations')}>Destinations</span>
                <span className="separator">→</span>
                <span className="current">{destination.name}</span>
              </div>
              <h1 className="destination-main-title">{destination.name}</h1>
              <p className="destination-country-tag">📍 {destination.country}</p>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-icon">⭐</span>
                  <span className="stat-value">{destination.rating}</span>
                  <span className="stat-label">Note</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">👥</span>
                  <span className="stat-value">{destination.travelers}</span>
                  <span className="stat-label">Voyageurs</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">🕒</span>
                  <span className="stat-value">{destination.duration}</span>
                  <span className="stat-label">Durée</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="image-gallery">
          {destination.images.map((img, index) => (
            <div
              key={index}
              className={`gallery-thumbnail ${selectedImage === index ? 'active' : ''}`}
              onClick={() => setSelectedImage(index)}
            >
              <img src={img} alt={`${destination.name} ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="destination-content">
        <div className="content-tabs">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Aperçu
          </button>
          <button
            className={`tab-button ${activeTab === 'attractions' ? 'active' : ''}`}
            onClick={() => setActiveTab('attractions')}
          >
            Attractions
          </button>
          <button
            className={`tab-button ${activeTab === 'activities' ? 'active' : ''}`}
            onClick={() => setActiveTab('activities')}
          >
            Activités
          </button>
          <button
            className={`tab-button ${activeTab === 'infos' ? 'active' : ''}`}
            onClick={() => setActiveTab('infos')}
          >
            Infos Pratiques
          </button>
        </div>

        <div className="content-body">
          {activeTab === 'overview' && (
            <div className="overview-tab">
              <div className="description-section">
                <h2>À propos de {destination.name}</h2>
                <p className="short-desc">{destination.description}</p>
                <p className="long-desc">{destination.longDescription}</p>
              </div>

              <div className="package-details">
                <h3>Inclus dans le package</h3>
                <div className="details-grid">
                  <div className="included-list">
                    <h4>✅ Inclus</h4>
                    <ul>
                      {destination.included.map((item, index) => (
                        <li key={index}>
                          <span className="check-icon">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="not-included-list">
                    <h4>❌ Non inclus</h4>
                    <ul>
                      {destination.notIncluded.map((item, index) => (
                        <li key={index}>
                          <span className="cross-icon">✗</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'attractions' && (
            <div className="attractions-tab">
              <h2>Attractions principales</h2>
              <div className="attractions-grid">
                {destination.attractions.map((attraction, index) => (
                  <div key={index} className="attraction-card">
                    <div className="attraction-icon">{attraction.icon}</div>
                    <h3>{attraction.name}</h3>
                    <p>{attraction.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="activities-tab">
              <h2>Activités recommandées</h2>
              <div className="activities-list">
                {destination.activities.map((activity, index) => (
                  <div key={index} className="activity-item">
                    <span className="activity-number">{index + 1}</span>
                    <span className="activity-name">{activity}</span>
                    <span className="activity-icon">→</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'infos' && (
            <div className="infos-tab">
              <h2>Informations pratiques</h2>
              <div className="info-grid">
                <div className="info-card">
                  <div className="info-icon">🌤️</div>
                  <h4>Meilleure saison</h4>
                  <p>{destination.bestSeason}</p>
                </div>
                <div className="info-card">
                  <div className="info-icon">💬</div>
                  <h4>Langue</h4>
                  <p>{destination.language}</p>
                </div>
                <div className="info-card">
                  <div className="info-icon">💰</div>
                  <h4>Monnaie</h4>
                  <p>{destination.currency}</p>
                </div>
                <div className="info-card">
                  <div className="info-icon">🕐</div>
                  <h4>Fuseau horaire</h4>
                  <p>{destination.timezone}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="booking-cta">
        <div className="cta-content">
          <h2>Prêt à réserver votre voyage à {destination.name} ?</h2>
          <p>Contactez nos experts pour un devis personnalisé</p>
          <div className="cta-buttons">
            <button className="btn-book-primary">
              Réserver maintenant
            </button>
            <button className="btn-contact-secondary">
              Nous contacter
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default DestinationDetails
