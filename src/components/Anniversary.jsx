import './Anniversary.css';
import carteMondeIcon from '../assets/carte-du-monde.png';
import soutienIcon from '../assets/soutien-technique.png';
import cadeauIcon from '../assets/boite-cadeau.png';

function Anniversary() {
  return (
    <section className="anniversary-home-section scroll-animate">
      <div className="anniversary-container">
        <div className="anniversary-badge-home">
          <div className="anniversary-number-home">25</div>
          <div className="anniversary-text-home">ANS</div>
          <div className="anniversary-sparkle">✨</div>
        </div>

        <div className="anniversary-content-home">
          <h2 className="anniversary-title">
            <span className="title-line">Un Quart de Siècle</span>
            <span className="title-highlight">d'Excellence</span>
          </h2>
          <p className="anniversary-subtitle-home">
            Depuis 2000, AMAK vous accompagne dans vos plus beaux voyages à travers le monde
          </p>

          <div className="anniversary-stats-home">
            <div className="stat-card">
              <div className="stat-icon">
                <img src={soutienIcon} alt="Clients" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
              </div>
              <div className="stat-number-home">150,000+</div>
              <div className="stat-label-home">Voyageurs satisfaits</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <img src={carteMondeIcon} alt="Monde" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
              </div>
              <div className="stat-number-home">180+</div>
              <div className="stat-label-home">Destinations</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <img src={cadeauIcon} alt="Anniversaire" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
              </div>
              <div className="stat-number-home">25</div>
              <div className="stat-label-home">Années d'expertise</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <img src={soutienIcon} alt="Satisfaction" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
              </div>
              <div className="stat-number-home">98%</div>
              <div className="stat-label-home">Clients recommandent</div>
            </div>
          </div>

          <div className="anniversary-cta">
            <p className="anniversary-message-home">
              Pour célébrer cet anniversaire, <strong>profitez de nos offres exclusives</strong> sur une sélection de destinations
            </p>
            <div className="anniversary-buttons">
              <a href="/discover" className="btn-anniversary-primary">
                Découvrir les offres
              </a>
              <a href="#special-offers" className="btn-anniversary-secondary">
                Voir les promotions
              </a>
            </div>
          </div>
        </div>

        <div className="confetti-container">
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
        </div>
      </div>
    </section>
  );
}

export default Anniversary;
