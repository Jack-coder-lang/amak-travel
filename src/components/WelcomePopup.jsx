import { useState, useEffect } from 'react';
import { X, Plane, Gift, Star } from 'lucide-react';
import './WelcomePopup.css';

function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Afficher le popup après 1 seconde si l'utilisateur ne l'a pas déjà vu
    const hasSeenWelcomePopup = sessionStorage.getItem('hasSeenWelcomePopup');

    if (!hasSeenWelcomePopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('hasSeenWelcomePopup', 'true');
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="welcome-popup-overlay" onClick={handleClose}>
      <div className="welcome-popup" onClick={(e) => e.stopPropagation()}>

        <button className="welcome-popup-close" onClick={handleClose} aria-label="Fermer">
          <X size={24} />
        </button>

        <div className="welcome-popup-content">

          <div className="welcome-popup-header">
            <div className="welcome-icon-container">
              <Plane size={50} className="welcome-plane-icon" />
            </div>
            <h2>Bienvenue chez AMAK Travel!</h2>
            <p className="welcome-subtitle">
              Votre voyage de rêve commence ici
            </p>
          </div>

          <div className="welcome-features">

            <div className="welcome-feature">
              <div className="welcome-feature-icon">
                <Gift size={32} />
              </div>
              <h3>Offres Exclusives</h3>
              <p>Profitez de nos tarifs imbattables sur tous les vols</p>
            </div>

            <div className="welcome-feature">
              <div className="welcome-feature-icon">
                <Star size={32} />
              </div>
              <h3>Service Premium</h3>
              <p>Assistance 24/7 pour tous vos besoins de voyage</p>
            </div>

            <div className="welcome-feature">
              <div className="welcome-feature-icon">
                <Plane size={32} />
              </div>
              <h3>Destinations Illimitées</h3>
              <p>Plus de 500 destinations en Afrique et dans le monde</p>
            </div>

          </div>

          <div className="welcome-message">
            <p>
              Découvrez nos offres spéciales et réservez votre prochain vol dès maintenant.
              Bénéficiez de notre expertise de 25 ans dans le voyage!
            </p>
          </div>

          <button className="welcome-cta" onClick={handleClose}>
            Explorer les destinations
          </button>

        </div>
      </div>
    </div>
  );
}

export default WelcomePopup;
