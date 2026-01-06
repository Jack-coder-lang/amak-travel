import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Loader2 } from 'lucide-react';

function SearchFlights() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const widgetContainerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadWidget();
  }, []);

  const loadWidget = async () => {
    try {
      setLoading(true);
      setError(null);

      // Appeler le backend PHP pour récupérer le widget RÉEL complet
      const backendUrl = import.meta.env.PROD
        ? 'https://amaktravel.com/backend/widget-loader-real.php'
        : 'http://localhost:8080/backend/widget-loader-real.php';

      const response = await fetch(backendUrl, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.success && widgetContainerRef.current) {
        // Injecter les styles HEAD
        if (data.data.head) {
          const styleDiv = document.createElement('div');
          styleDiv.innerHTML = data.data.head;
          const styles = styleDiv.querySelectorAll('style, link');
          styles.forEach(style => {
            if (!document.querySelector(`[data-widget-style="${style.textContent?.substring(0, 50)}"]`)) {
              const newStyle = style.cloneNode(true);
              newStyle.setAttribute('data-widget-style', style.textContent?.substring(0, 50) || 'widget');
              document.head.appendChild(newStyle);
            }
          });
        }

        // Injecter le contenu BODY (formulaire + zone de résultats du widget)
        if (data.data.body) {
          widgetContainerRef.current.innerHTML = data.data.body;
        }

        // Injecter les scripts FOOTER
        if (data.data.footer) {
          const scriptDiv = document.createElement('div');
          scriptDiv.innerHTML = data.data.footer;
          const scripts = scriptDiv.querySelectorAll('script');
          scripts.forEach(script => {
            const newScript = document.createElement('script');
            if (script.src) {
              newScript.src = script.src;
              newScript.async = true;
            } else {
              newScript.textContent = script.textContent;
            }
            document.body.appendChild(newScript);
          });
        }

        setLoading(false);
      } else {
        throw new Error(data.error || 'Impossible de charger le widget');
      }
    } catch (err) {
      console.error('❌ Erreur de chargement du widget:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header
        onLogoClick={() => navigate('/')}
        user={user}
        onNavigate={navigate}
      />

      <main className="search-flights-page" style={{ minHeight: '80vh', padding: '2rem 0' }}>
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              ✈️ Recherche de Vols
            </h1>
            <p className="text-gray-600">
              Trouvez les meilleurs vols pour votre prochaine destination
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-12 text-center">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Chargement du widget de recherche...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 rounded-2xl border border-red-200 p-8 text-center">
              <div className="text-red-600 text-5xl mb-4">⚠️</div>
              <h2 className="text-xl font-bold text-red-900 mb-2">Erreur de chargement</h2>
              <p className="text-red-700 mb-4">{error}</p>
              <button
                onClick={loadWidget}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                🔄 Réessayer
              </button>
            </div>
          )}

          {/* Widget Container - Formulaire ET Résultats du widget Sabre */}
          {!loading && !error && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
              <div
                ref={widgetContainerRef}
                className="widget-content p-6"
                style={{ minHeight: '400px' }}
              />
            </div>
          )}

          {/* Info Banner */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Pourquoi réserver avec nous ?
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💰</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Prix compétitifs</h4>
                  <p className="text-sm text-gray-600">Meilleures offres du marché</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🛡️</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Réservation sécurisée</h4>
                  <p className="text-sm text-gray-600">Confirmation instantanée</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">📞</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Support 24/7</h4>
                  <p className="text-sm text-gray-600">Service client disponible</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔄</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Flexibilité</h4>
                  <p className="text-sm text-gray-600">Modification et annulation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default SearchFlights;
