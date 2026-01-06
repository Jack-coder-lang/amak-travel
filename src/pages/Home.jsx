import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FlightResults from '../components/FlightResults';
import BookingForm from '../components/BookingForm';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Destinations from '../components/Destinations';
import WhyChooseUs from '../components/WhyChooseUs';
import PopularDestinations from '../components/PopularDestinations';
import Testimonials from '../components/Testimonials';
import SpecialOffers from '../components/SpecialOffers';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import AnniversaryPopup from '../components/AnniversaryPopup';
import WelcomePopup from '../components/WelcomePopup';
import '../App.css';

function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState('home');
  const [searchData, setSearchData] = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [bookingData, setBookingData] = useState(null);
  const iframeRef = useRef(null);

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

    // Écouter les changements dans l'iframe du widget
    const checkIframeUrl = () => {
      try {
        if (iframeRef.current && iframeRef.current.contentWindow) {
          const iframeUrl = iframeRef.current.contentWindow.location.href;
          const iframeHash = iframeRef.current.contentWindow.location.hash;

          // Si l'iframe affiche des résultats (détecté par le hash qui contient un ID)
          if (iframeHash && iframeHash.length > 1) {
            console.log('🎯 Résultats détectés dans iframe:', iframeHash);
            // Rediriger TOUTE la page vers /flight-results avec le hash
            window.location.href = `/flight-results${iframeHash}`;
          }
        }
      } catch (e) {
        // Erreur CORS normale quand iframe est sur un domaine différent
        // On ne peut pas lire l'URL de l'iframe à cause de la sécurité CORS
      }
    };

    // Vérifier périodiquement si l'iframe a changé d'URL
    const intervalId = setInterval(checkIframeUrl, 500);

    return () => {
      observer.disconnect();
      clearInterval(intervalId);
    };
  }, [currentStep]);

  const handleSearch = (data) => {
    setSearchData(data);
    setCurrentStep('results');
    window.scrollTo(0, 0);
  };

  const handleFlightSelect = (flight) => {
    setSelectedFlight(flight);
    setCurrentStep('booking');
    window.scrollTo(0, 0);
  };

  const handleBooking = (data) => {
    setBookingData(data);
    setCurrentStep('confirmation');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentStep('home');
    setSearchData(null);
    setSelectedFlight(null);
    setBookingData(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      <Header
        onLogoClick={handleBackToHome}
        showBackButton={currentStep !== 'home'}
        onBack={handleBackToHome}
        user={user}
        onNavigate={navigate}
      />

      {currentStep === 'home' && (
        <>
          <WelcomePopup />
          <AnniversaryPopup />
          <Hero />
          <div className="flight-search-section" style={{ padding: '80px 20px', background: 'linear-gradient(135deg, #64bcc5 0%, #4ba6d9 100%)' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <p style={{ color: 'rgba(255,255,255,0.95)', fontSize: '1.1rem', fontWeight: '500' }}>
                  Trouvez et réservez les meilleurs vols au meilleur prix
                </p>
              </div>
              <div style={{ background: 'var(--bg-primary)', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 60px var(--shadow)' }}>
                <iframe
                  ref={iframeRef}
                  src="https://amaktravel.com/flight_widget/"
                  style={{
                    width: '100%',
                    minHeight: '700px',
                    height: 'auto',
                    border: 'none',
                    display: 'block',
                    overflow: 'auto'
                  }}
                  title="Flight Search Widget"
                  allow="fullscreen"
                />
              </div>
            </div>
          </div>
          <Destinations />
          <PopularDestinations />
          <WhyChooseUs />
          <SpecialOffers />
          <Testimonials />
          <Newsletter />
          <Footer />
        </>
      )}

      {currentStep === 'results' && (
        <main className="main-content">
          <FlightResults
            searchData={searchData}
            onSelectFlight={handleFlightSelect}
            onBackToSearch={handleBackToHome}
          />
        </main>
      )}

      {currentStep === 'booking' && (
        <main className="main-content">
          <BookingForm
            flight={selectedFlight}
            onBooking={handleBooking}
            onBack={() => setCurrentStep('results')}
          />
        </main>
      )}

      {currentStep === 'confirmation' && (
        <main className="main-content">
          <div className="confirmation-container">
            <div className="confirmation-card">
              <div className="confirmation-icon">✓</div>
              <h2>Réservation Confirmée!</h2>
              <p>Votre réservation a été effectuée avec succès.</p>
              <div className="confirmation-details">
                <p><strong>Numéro de réservation:</strong> {Math.random().toString(36).substring(2, 11).toUpperCase()}</p>
                <p><strong>Vol:</strong> {selectedFlight?.flightNumber}</p>
                <p><strong>Passager:</strong> {bookingData?.firstName} {bookingData?.lastName}</p>
              </div>
              <button onClick={handleBackToHome} className="btn-primary">
                Retour à l'accueil
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

export default Home;
