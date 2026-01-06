import { Link } from 'react-router-dom';
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>AMAK Travel</h3>
            <p>Votre partenaire de confiance pour des voyages inoubliables à travers l'Afrique et le monde.</p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">Twitter</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Liens Rapides</h4>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/about">À Propos</Link></li>
              <li><Link to="/discover">Destinations</Link></li>
              <li><a href="https://wa.me/2250707695439" target="_blank" rel="noopener noreferrer">Contact WhatsApp</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Nos Services</h4>
            <ul>
              <li>Billets d'avion</li>
              <li>Croisières</li>
              <li>Billets de train</li>
              <li>Location de voiture</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:contact@amaktravel.com">contact@amaktravel.com</a></li>
              <li><a href="tel:0707695439">07 07 69 54 39</a></li>
              <li><a href="tel:0140648439">01 40 64 84 39</a></li>
              <li>ABIDJAN-PLATEAU<br/>Côte d'Ivoire</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 AMAK. Tous droits réservés.</p>
          <div className="footer-links">
            <a href="#privacy">Politique de Confidentialité</a>
            <a href="#terms">Conditions d'Utilisation</a>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
