import { useState, useEffect } from 'react';
import { Phone, MapPin, Mail, Ship, Train, Car, Plane, Calendar, Send } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import config from '../config';
import './About.css';

function About() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Smooth scroll and animation setup
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.scroll-animate').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Form state for travel planning
  const [planningForm, setPlanningForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });

  const services = [
    {
      icon: Plane,
      title: 'Réservation de vols',
      description: 'Billets d\'avion pour toutes destinations africaines et internationales'
    },
    {
      icon: Ship,
      title: 'Croisières',
      description: 'Croisières de luxe et découvertes maritimes exceptionnelles'
    },
    {
      icon: Train,
      title: 'Billets de train',
      description: 'Réservation de trajets en train pour vos déplacements confortables'
    },
    {
      icon: Car,
      title: 'Location de voiture',
      description: 'Large gamme de véhicules disponibles pour tous vos besoins'
    }
  ];

  // Handle form input changes
  const handlePlanningChange = (e) => {
    const { name, value } = e.target;
    setPlanningForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handlePlanningSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage({ type: '', text: '' });

    try {
      const response = await axios.post(`${config.API_URL}/api/contact/plan-travel`, {
        ...planningForm,
        recipientEmail: 'joycekpokpa@amaktravel.com'
      });

      if (response.data.success) {
        setSubmitMessage({
          type: 'success',
          text: 'Votre demande a été envoyée avec succès ! Nous vous contacterons bientôt.'
        });
        // Reset form
        setPlanningForm({
          name: '',
          email: '',
          phone: '',
          service: '',
          destination: '',
          departureDate: '',
          returnDate: '',
          passengers: 1,
          message: ''
        });
      }
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'Une erreur est survenue. Veuillez réessayer ou nous contacter directement.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="about-page">
      <Header
        onLogoClick={() => navigate('/')}
        user={user}
        onNavigate={navigate}
      />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1>À Propos d'AMAK Travel</h1>
          <p>Votre partenaire de confiance pour tous vos voyages depuis 25 ans</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="about-container">

        {/* Introduction */}
        <section className="about-intro scroll-animate">
          <h2>Qui sommes-nous ?</h2>
          <p>
            AMAK Travel est une agence de voyage spécialisée dans les destinations africaines
            et internationales. Depuis 25 ans, nous accompagnons nos clients dans la réalisation
            de leurs rêves de voyage avec professionnalisme et passion.
          </p>
          <p>
            Notre expertise couvre tous les aspects du voyage : billets d'avion, croisières,
            trains, location de voitures et bien plus encore. Nous nous engageons à vous offrir
            le meilleur service au meilleur prix.
          </p>
        </section>

        {/* Services */}
        <section className="about-services scroll-animate">
          <h2>Nos Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">
                  <service.icon size={40} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="about-team scroll-animate">
          <div className="section-header">
            <div className="section-badge">Notre Équipe</div>
            <h2 className="section-title">Rencontrez Notre Équipe</h2>
            <p className="section-subtitle">Des professionnels passionnés à votre service</p>
          </div>

          <div className="team-grid">
            <div className="team-card">
              <div className="team-photo">
                <img
                  src="/assets/img/img1.jpeg"
                  alt="Joyce Kpokpa"
                />
              </div>
              <div className="team-info">
                <h3>Joyce Kpokpa</h3>
                <p className="team-role">Directrice Générale</p>
              </div>
            </div>

            <div className="team-card">
              <div className="team-photo">
                <img
                  src="/assets/img/img2.jpeg"
                  alt="Agent 2"
                />
              </div>
              <div className="team-info">
                <h3>Marie Diallo</h3>
                <p className="team-role">Agent Vols Internationaux</p>
              </div>
            </div>

            <div className="team-card">
              <div className="team-photo">
                <img
                  src="/assets/img/img9.jpeg"
                  alt="Agent 3"
                />
              </div>
              <div className="team-info">
                <h3>Jean Kouassi</h3>
                <p className="team-role">Conseiller Voyages</p>
              </div>
            </div>

            <div className="team-card">
              <div className="team-photo">
                <img
                  src="/assets/img/img4.jpeg"
                  alt="Agent 4"
                />
              </div>
              <div className="team-info">
                <h3>Fatou Touré</h3>
                <p className="team-role">Agent Croisières</p>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="about-videos scroll-animate">
          <div className="section-header">
            <div className="section-badge">Découvrez AMAK Travel</div>
            <h2 className="section-title">Nos Vidéos</h2>
            <p className="section-subtitle">Plongez dans l'univers de nos services</p>
          </div>

          <div className="videos-grid">
            <div className="video-card">
              <div className="video-wrapper">
                <video controls poster="/assets/img/img5.jpeg">
                  <source src="/assets/video/video1.mp4" type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
              <div className="video-info">
                <h3>Présentation de nos services</h3>
                <p>Découvrez tous nos services de voyage</p>
              </div>
            </div>

            <div className="video-card">
              <div className="video-wrapper">
                <video controls poster="/assets/img/img6.jpeg">
                  <source src="/assets/video/video2.mp4" type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
              <div className="video-info">
                <h3>Témoignages clients</h3>
                <p>Ce que nos clients disent de nous</p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Carousel Section */}
        <section className="about-gallery scroll-animate">
          <div className="section-header">
            <div className="section-badge">Notre Galerie</div>
            <h2 className="section-title">Découvrez AMAK Travel</h2>
            <p className="section-subtitle">Notre équipe professionnelle à votre service</p>
          </div>

          <div className="gallery-carousel">
            <div className="gallery-grid">
              <div className="gallery-card">
                <div className="gallery-image-wrapper">
                  <img
                    src="/assets/img/img7.jpeg"
                    alt="Équipe AMAK Travel"
                    className="gallery-image"
                  />
                  <div className="gallery-overlay">
                    <h3>Notre Équipe</h3>
                    <p>Des experts passionnés à votre écoute</p>
                  </div>
                </div>
              </div>

              <div className="gallery-card">
                <div className="gallery-image-wrapper">
                  <img
                    src="/assets/img/img8.jpeg"
                    alt="Agents AMAK Travel"
                    className="gallery-image"
                  />
                  <div className="gallery-overlay">
                    <h3>Service Client</h3>
                    <p>Accompagnement personnalisé 7j/7</p>
                  </div>
                </div>
              </div>

              <div className="gallery-card">
                <div className="gallery-image-wrapper">
                  <img
                    src="/assets/img/img10.jpeg"
                    alt="Conseillers AMAK"
                    className="gallery-image"
                  />
                  <div className="gallery-overlay">
                    <h3>Nos Conseillers</h3>
                    <p>Experts en voyages internationaux</p>
                  </div>
                </div>
              </div>

              <div className="gallery-card">
                <div className="gallery-image-wrapper">
                  <img
                    src="/assets/img/img11.jpeg"
                    alt="Professionnels AMAK"
                    className="gallery-image"
                  />
                  <div className="gallery-overlay">
                    <h3>Professionnalisme</h3>
                    <p>25 ans d'expérience à votre service</p>
                  </div>
                </div>
              </div>

              <div className="gallery-card">
                <div className="gallery-image-wrapper">
                  <img
                    src="/assets/img/img12.jpeg"
                    alt="Excellence AMAK"
                    className="gallery-image"
                  />
                  <div className="gallery-overlay">
                    <h3>Excellence</h3>
                    <p>Votre satisfaction, notre priorité</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Travel Planning Section */}
        <section className="travel-planning scroll-animate">
          <div className="planning-header">
            <Calendar size={48} />
            <h2>Planifiez Votre Voyage</h2>
            <p>Remplissez le formulaire ci-dessous et notre équipe vous contactera pour organiser votre voyage sur mesure</p>
          </div>

          <form onSubmit={handlePlanningSubmit} className="planning-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Nom complet *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={planningForm.name}
                  onChange={handlePlanningChange}
                  required
                  placeholder="Votre nom complet"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={planningForm.email}
                  onChange={handlePlanningChange}
                  required
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Téléphone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={planningForm.phone}
                  onChange={handlePlanningChange}
                  required
                  placeholder="+225 XX XX XX XX XX"
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">Service souhaité *</label>
                <select
                  id="service"
                  name="service"
                  value={planningForm.service}
                  onChange={handlePlanningChange}
                  required
                >
                  <option value="">Sélectionnez un service</option>
                  <option value="vol">Réservation de vols</option>
                  <option value="croisiere">Croisières</option>
                  <option value="train">Billets de train</option>
                  <option value="voiture">Location de voiture</option>
                  <option value="package">Package complet</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="destination">Destination *</label>
                <input
                  type="text"
                  id="destination"
                  name="destination"
                  value={planningForm.destination}
                  onChange={handlePlanningChange}
                  required
                  placeholder="Où souhaitez-vous aller ?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="passengers">Nombre de passagers *</label>
                <input
                  type="number"
                  id="passengers"
                  name="passengers"
                  value={planningForm.passengers}
                  onChange={handlePlanningChange}
                  required
                  min="1"
                  placeholder="1"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="departureDate">Date de départ *</label>
                <input
                  type="date"
                  id="departureDate"
                  name="departureDate"
                  value={planningForm.departureDate}
                  onChange={handlePlanningChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="returnDate">Date de retour</label>
                <input
                  type="date"
                  id="returnDate"
                  name="returnDate"
                  value={planningForm.returnDate}
                  onChange={handlePlanningChange}
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="message">Message / Besoins spécifiques</label>
              <textarea
                id="message"
                name="message"
                value={planningForm.message}
                onChange={handlePlanningChange}
                rows="5"
                placeholder="Décrivez-nous vos besoins, préférences ou toute information importante..."
              ></textarea>
            </div>

            {submitMessage.text && (
              <div className={`submit-message ${submitMessage.type}`}>
                {submitMessage.text}
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              <Send size={20} />
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
            </button>
          </form>
        </section>

        {/* Contact Information */}
        <section className="about-contact scroll-animate">
          <h2>Contactez-nous</h2>
          <div className="contact-grid">

            {/* Address */}
            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={32} />
              </div>
              <h3>Adresse</h3>
              <p>ABIDJAN-PLATEAU</p>
              <p>Côte d'Ivoire</p>
            </div>

            {/* Phone */}
            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={32} />
              </div>
              <h3>Téléphone</h3>
              <a href="tel:0707695439">07 07 69 54 39</a>
              <a href="tel:0140648439">01 40 64 84 39</a>
            </div>

            {/* WhatsApp */}
            <div className="contact-card">
              <div className="contact-icon whatsapp">
                <Phone size={32} />
              </div>
              <h3>WhatsApp</h3>
              <a
                href="https://wa.me/2250707695439"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link"
              >
                +225 07 07 69 54 39
              </a>
              <a
                href="https://wa.me/2250140648439"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link"
              >
                +225 01 40 64 84 39
              </a>
            </div>

            {/* Email */}
            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={32} />
              </div>
              <h3>Email</h3>
              <a href="mailto:contact@amaktravel.com">contact@amaktravel.com</a>
              <a href="mailto:info@amaktravel.com">info@amaktravel.com</a>
            </div>

          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta scroll-animate">
          <h2>Prêt à partir à l'aventure ?</h2>
          <p>Contactez-nous dès aujourd'hui et laissez-nous organiser votre prochain voyage</p>
          <div className="cta-buttons">
            <button className="btn-primary" onClick={() => navigate('/')}>
              Réserver un vol
            </button>
            <a
              href="https://wa.me/2250707695439"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Nous contacter sur WhatsApp
            </a>
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
}

export default About;
