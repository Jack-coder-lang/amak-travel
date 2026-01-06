import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import airplanIcon from '../assets/airplan.png';

const FlightWidget = () => {
  const iframeRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [iframeHeight, setIframeHeight] = useState('600px');

  useEffect(() => {
    // Écouter les messages du widget pour ajuster la hauteur
    const handleMessage = (event) => {
      // Vérifier l'origine pour la sécurité (à adapter selon votre domaine)
      if (event.data && event.data.height) {
        setIframeHeight(event.data.height + 'px');
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const handleIframeLoad = () => {
    setLoading(false);
  };

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center p-2">
                <img src={airplanIcon} alt="Avion" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Recherche de Vols</h1>
            </div>
            <p className="text-gray-600">Trouvez les meilleurs vols pour votre prochaine destination</p>
          </div>
        </div>

        {/* Widget Container */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          {/* Loading State */}
          {loading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="text-center">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Chargement du widget de recherche...</p>
              </div>
            </div>
          )}

          {/* Iframe */}
          <div className="relative">
            <iframe
              ref={iframeRef}
              src={import.meta.env.VITE_FLIGHT_WIDGET_URL || "http://localhost:8000/flight_widget_iframe.php"}
              className="w-full border-0"
              style={{
                minHeight: iframeHeight,
                height: iframeHeight,
                overflow: 'hidden'
              }}
              title="Flight Search Widget"
              onLoad={handleIframeLoad}
              allowFullScreen
            />
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 p-2">
              <img src={airplanIcon} alt="Avion" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Pourquoi réserver avec nous ?</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  <span>Prix compétitifs et meilleures offres du marché</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  <span>Service client disponible 24h/24 et 7j/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  <span>Réservation sécurisée et confirmation instantanée</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  <span>Modification et annulation flexibles</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightWidget;
