import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './FlightResults.css';

function FlightResults() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [widgetContent, setWidgetContent] = useState(null);

  // Extraire les paramètres de recherche de l'URL
  // Le widget Sabre peut rediriger avec un hash (ex: #171728100-0)
  const hash = window.location.hash.substring(1); // Enlever le #

  const searchCriteria = {
    origin: searchParams.get('origin') || searchParams.get('from') || '',
    destination: searchParams.get('destination') || searchParams.get('to') || '',
    departureDate: searchParams.get('departureDate') || searchParams.get('departure') || searchParams.get('depart') || '',
    returnDate: searchParams.get('returnDate') || searchParams.get('return') || '',
    adults: parseInt(searchParams.get('adults') || searchParams.get('pax') || '1'),
    children: parseInt(searchParams.get('children') || '0'),
    infants: parseInt(searchParams.get('infants') || '0'),
    class: searchParams.get('class') || searchParams.get('cabin') || 'economy',
    tripType: searchParams.get('tripType') || searchParams.get('type') || 'roundtrip',
    resultId: hash || '' // ID de résultat du widget Sabre
  };

  useEffect(() => {
    fetchFlightResults();
  }, [searchParams]);

  const fetchFlightResults = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('🔍 Paramètres de recherche:', searchCriteria);
      console.log('🔍 Hash détecté:', hash);

      // Vérifier si on a un hash (ID de résultat)
      if (!hash || hash.length === 0) {
        // Pas de hash = pas de résultats à afficher
        console.log('⚠️ Aucun hash détecté, redirection vers page d\'accueil');
        setLoading(false);
        setWidgetContent(null);
        return;
      }

      // Simuler un délai pour l'UX
      await new Promise(resolve => setTimeout(resolve, 500));

      // Marquer comme chargé - l'iframe affichera les résultats
      setWidgetContent({ loaded: true });
      setLoading(false);
    } catch (err) {
      console.error('❌ Erreur:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  const handleBackToSearch = () => {
    navigate('/');
  };

  // Injecter le contenu du widget dans la page
  useEffect(() => {
    if (widgetContent) {
      // Injecter les styles du head
      if (widgetContent.head) {
        const styleElement = document.createElement('div');
        styleElement.innerHTML = widgetContent.head;
        const styles = styleElement.querySelectorAll('style, link');
        styles.forEach(style => {
          document.head.appendChild(style.cloneNode(true));
        });
      }

      // Ajouter des styles pour isoler le widget et éviter qu'il déforme la page
      const fixWidgetStyles = document.createElement('style');
      fixWidgetStyles.textContent = `
        /* Isoler les styles du widget pour qu'ils n'affectent que son conteneur */
        .widget-results {
          all: initial;
          display: block;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .widget-body-content {
          all: initial;
          display: block;
          background: white;
          padding: 20px;
          border-radius: 8px;
        }

        .widget-body-content * {
          all: revert;
        }
      `;
      document.head.appendChild(fixWidgetStyles);

      // Injecter les scripts du footer après le rendu du body
      if (widgetContent.footer) {
        const scriptContainer = document.createElement('div');
        scriptContainer.innerHTML = widgetContent.footer;
        const scripts = scriptContainer.querySelectorAll('script');
        scripts.forEach(script => {
          const newScript = document.createElement('script');
          if (script.src) {
            newScript.src = script.src;
          } else {
            newScript.textContent = script.textContent;
          }
          document.body.appendChild(newScript);
        });
      }
    }

    // Cleanup sur démontage
    return () => {
      // Nettoyer les styles et scripts injectés si nécessaire
    };
  }, [widgetContent]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      return new Date(dateString).toLocaleDateString('fr-FR', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="app">
      <Header
        onLogoClick={() => navigate('/')}
        showBackButton={true}
        onBack={handleBackToSearch}
        user={user}
        onNavigate={navigate}
      />

      <main className="flight-results-page">
        <div className="results-container">
          {/* Header avec critères de recherche */}
          <div className="search-summary">
            <div className="summary-header">
              <h1>✈️ Résultats de recherche</h1>
              <button className="modify-search-btn" onClick={handleBackToSearch}>
                ✏️ Modifier la recherche
              </button>
            </div>

            {(searchCriteria.origin || searchCriteria.destination) && (
              <div className="search-criteria">
                <div className="criteria-item">
                  <span className="criteria-icon">📍</span>
                  <span className="criteria-label">Itinéraire:</span>
                  <span className="criteria-value">
                    <strong>{searchCriteria.origin || '...'}</strong> → <strong>{searchCriteria.destination || '...'}</strong>
                  </span>
                </div>
                <div className="criteria-item">
                  <span className="criteria-icon">📅</span>
                  <span className="criteria-label">Départ:</span>
                  <span className="criteria-value">{formatDate(searchCriteria.departureDate)}</span>
                </div>
                {searchCriteria.returnDate && searchCriteria.tripType === 'roundtrip' && (
                  <div className="criteria-item">
                    <span className="criteria-icon">🔄</span>
                    <span className="criteria-label">Retour:</span>
                    <span className="criteria-value">{formatDate(searchCriteria.returnDate)}</span>
                  </div>
                )}
                <div className="criteria-item">
                  <span className="criteria-icon">👥</span>
                  <span className="criteria-label">Passagers:</span>
                  <span className="criteria-value">
                    {searchCriteria.adults} adulte{searchCriteria.adults > 1 ? 's' : ''}
                    {searchCriteria.children > 0 && `, ${searchCriteria.children} enfant${searchCriteria.children > 1 ? 's' : ''}`}
                    {searchCriteria.infants > 0 && `, ${searchCriteria.infants} bébé${searchCriteria.infants > 1 ? 's' : ''}`}
                  </span>
                </div>
                <div className="criteria-item">
                  <span className="criteria-icon">💺</span>
                  <span className="criteria-label">Classe:</span>
                  <span className="criteria-value">{searchCriteria.class}</span>
                </div>
              </div>
            )}
          </div>

          {/* État de chargement */}
          {loading && (
            <div className="loading-state">
              <div className="loading-animation">
                <div className="plane-loader">✈️</div>
              </div>
              <h2>Recherche des meilleurs vols...</h2>
              <p>Veuillez patienter pendant que nous recherchons les offres disponibles</p>
            </div>
          )}

          {/* Erreur */}
          {error && (
            <div className="error-state">
              <div className="error-icon">⚠️</div>
              <h2>Erreur lors de la recherche</h2>
              <p>{error}</p>
              <button className="retry-btn" onClick={fetchFlightResults}>
                🔄 Réessayer
              </button>
            </div>
          )}

          {/* Résultats du widget Sabre dans iframe */}
          {!loading && !error && widgetContent && (
            <div className="widget-results" style={{ width: '100%', minHeight: '800px' }}>
              <iframe
                src={`https://amaktravel.com/flight_widget/${hash ? `#${hash}` : ''}`}
                style={{
                  width: '100%',
                  minHeight: '800px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: 'white'
                }}
                title="Flight Results"
                allow="fullscreen"
              />
            </div>
          )}

          {/* Message si aucun résultat */}
          {!loading && !error && !widgetContent && (
            <div className="no-results">
              <div className="no-results-icon">✈️</div>
              <h2>Aucune recherche en cours</h2>
              <p>Veuillez effectuer une recherche de vol depuis la page d'accueil</p>
              <button className="modify-search-btn" onClick={handleBackToSearch}>
                Retour à la page d'accueil
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default FlightResults;
