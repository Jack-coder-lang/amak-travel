import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import carteMondeIcon from '../assets/carte-du-monde.png';
import soutienIcon from '../assets/soutien-technique.png';
import cadeauIcon from '../assets/boite-cadeau.png';
import './AnniversaryPopup.css';

function AnniversaryPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Afficher le popup après 3 secondes si l'utilisateur ne l'a pas déjà vu
    const hasSeenPopup = sessionStorage.getItem('hasSeenAnniversaryPopup');

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('hasSeenAnniversaryPopup', 'true');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="anniversary-popup-overlay" onClick={handleClose}>
      <div className="anniversary-popup" onClick={(e) => e.stopPropagation()}>

        <button className="popup-close" onClick={handleClose} aria-label="Fermer">
          <X size={24} />
        </button>

        <div className="popup-content">

          <div className="popup-header">
            <div className="anniversary-badge-popup">
              <span className="anniversary-number">25</span>
              <span className="anniversary-text">ans</span>
            </div>
            <h2>Célébrons ensemble 25 ans d'excellence!</h2>
            <p className="popup-subtitle">
              Un quart de siècle à vous faire voyager à travers l'Afrique et le monde entier
            </p>
          </div>

          <div className="popup-stats">

            <div className="popup-stat">
              <div className="stat-icon-popup">
                <img
                  src={carteMondeIcon}
                  alt="Destinations"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div className="stat-number">500+</div>
              <div className="stat-label">Destinations</div>
            </div>

            <div className="popup-stat">
              <div className="stat-icon-popup">
                <img
                  src={soutienIcon}
                  alt="Clients satisfaits"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Clients satisfaits</div>
            </div>

            <div className="popup-stat">
              <div className="stat-icon-popup">
                <img
                  src={cadeauIcon}
                  alt="Offres exclusives"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div className="stat-number">1000+</div>
              <div className="stat-label">Offres exclusives</div>
            </div>

          </div>

          <div className="popup-message">
            <p>
              Merci de nous avoir fait confiance pendant 25 ans!
              Profitez de nos offres spéciales anniversaire et découvrez pourquoi
              des milliers de voyageurs nous choisissent chaque année.
            </p>
          </div>

          <button className="popup-cta" onClick={handleClose}>
            Découvrir nos offres
          </button>

        </div>
      </div>
    </div>
  );
}

export default AnniversaryPopup;
