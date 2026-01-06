import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import logo from '../assets/amak_logo.png';
import './Discover.css';
import config from '../config';

function Discover() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [destinations, setDestinations] = useState([]);
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('all');

  const API_URL = config.API_URL;

  useEffect(() => {
    fetchDestinations();
  }, []);

  useEffect(() => {
    filterDestinations();
  }, [searchTerm, selectedSeason, destinations]);

  const fetchDestinations = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/destinations`);
      setDestinations(response.data.destinations);
      setFilteredDestinations(response.data.destinations);
    } catch (error) {
      console.error('Erreur lors de la récupération des destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterDestinations = () => {
    let filtered = destinations;

    if (searchTerm) {
      filtered = filtered.filter(
        (dest) =>
          dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dest.country.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSeason !== 'all') {
      filtered = filtered.filter(
        (dest) => dest.popular_season?.toLowerCase() === selectedSeason.toLowerCase()
      );
    }

    setFilteredDestinations(filtered);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSeasonChange = (season) => {
    setSelectedSeason(season);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }

    return stars;
  };

  return (
    <div className="discover-container">
      <nav className="discover-nav">
        <div className="nav-brand" onClick={() => navigate('/')}>
          <img src={logo} alt="AMAK" className="nav-logo" />
        </div>
        <div className="nav-actions">
          {user ? (
            <button onClick={() => navigate('/dashboard')} className="btn-nav">
              Mon compte
            </button>
          ) : (
            <>
              <button onClick={() => navigate('/login')} className="btn-nav">
                Connexion
              </button>
              <button onClick={() => navigate('/register')} className="btn-nav-primary">
                Inscription
              </button>
            </>
          )}
        </div>
      </nav>

      <header className="discover-header">
        <div className="header-overlay">
          <h1>Découvrez le monde</h1>
          <p>Explorez nos destinations les plus populaires</p>
        </div>
      </header>

      <div className="discover-content">
        {/* Section 25 ans */}
        <div className="anniversary-section">
          <div className="anniversary-badge">
            <div className="anniversary-number">25</div>
            <div className="anniversary-text">ANS</div>
          </div>
          <div className="anniversary-content">
            <h2>Un Quart de Siècle d'Excellence</h2>
            <p className="anniversary-subtitle">Depuis 2000, AMAK vous accompagne dans vos plus beaux voyages</p>
            <div className="anniversary-stats">
              <div className="stat-item">
                <div className="stat-number">150,000+</div>
                <div className="stat-label">Voyageurs satisfaits</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">180+</div>
                <div className="stat-label">Destinations</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">25</div>
                <div className="stat-label">Années d'expertise</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Clients recommandent</div>
              </div>
            </div>
            <p className="anniversary-message">
              Merci de votre confiance ! Pour célébrer cet anniversaire,
              profitez de nos offres exclusives sur une sélection de destinations.
            </p>
          </div>
        </div>

        <div className="filter-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Rechercher une destination..."
              value={searchTerm}
              onChange={handleSearch}
              className="search-input"
            />
          </div>

          <div className="season-filters">
            <button
              className={`filter-btn ${selectedSeason === 'all' ? 'active' : ''}`}
              onClick={() => handleSeasonChange('all')}
            >
              Toutes les saisons
            </button>
            <button
              className={`filter-btn ${selectedSeason === 'printemps' ? 'active' : ''}`}
              onClick={() => handleSeasonChange('printemps')}
            >
              Printemps
            </button>
            <button
              className={`filter-btn ${selectedSeason === 'été' ? 'active' : ''}`}
              onClick={() => handleSeasonChange('été')}
            >
              Été
            </button>
            <button
              className={`filter-btn ${selectedSeason === 'automne' ? 'active' : ''}`}
              onClick={() => handleSeasonChange('automne')}
            >
              Automne
            </button>
            <button
              className={`filter-btn ${selectedSeason === 'hiver' ? 'active' : ''}`}
              onClick={() => handleSeasonChange('hiver')}
            >
              Hiver
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">Chargement des destinations...</div>
        ) : filteredDestinations.length === 0 ? (
          <div className="empty-state">
            <p>Aucune destination trouvée</p>
          </div>
        ) : (
          <div className="destinations-grid">
            {filteredDestinations.map((destination) => (
              <div key={destination.id} className="destination-card">
                {destination.featured && (
                  <div className="featured-badge">⭐ En vedette</div>
                )}

                <div className="destination-image">
                  {destination.image_url ? (
                    <img src={destination.image_url} alt={destination.name} />
                  ) : (
                    <div className="image-placeholder">
                      <span className="placeholder-icon">🌍</span>
                    </div>
                  )}
                </div>

                <div className="destination-content">
                  <div className="destination-header">
                    <h3>{destination.name}</h3>
                    <p className="country">{destination.country}</p>
                  </div>

                  <p className="description">{destination.description}</p>

                  <div className="destination-info">
                    <div className="info-item">
                      <span className="info-label">Saison idéale</span>
                      <span className="info-value">{destination.popular_season || 'Toute l\'année'}</span>
                    </div>
                  </div>

                  {destination.rating > 0 && (
                    <div className="rating">
                      <div className="stars">
                        {renderStars(destination.rating)}
                      </div>
                      <span className="rating-value">{destination.rating}/5</span>
                    </div>
                  )}

                  <button
                    onClick={() => navigate('/')}
                    className="btn-explore"
                  >
                    Explorer les vols
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="discover-footer">
        <p>&copy; 2024 AMAK. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

export default Discover;
