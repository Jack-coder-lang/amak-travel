import { useEffect, useState } from 'react'
import './Hero.css'
import carteMondeIcon from '../assets/carte-du-monde.png'

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1920&q=80',
      title: 'Découvrez l\'Afrique Authentique',
      subtitle: 'De Marrakech au Cap, explorez la richesse culturelle du continent'
    },
    {
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&q=80',
      title: 'Safaris & Aventures Africaines',
      subtitle: 'Vivez des expériences inoubliables au cœur de la nature sauvage'
    },
    {
      image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=1920&q=80',
      title: 'Trésors d\'Afrique du Nord',
      subtitle: 'Médinas ancestrales, déserts majestueux et traditions millénaires'
    },
    {
      image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1920&q=80',
      title: 'Plages Paradisiaques Africaines',
      subtitle: 'Zanzibar, Seychelles, Cap-Vert... L\'océan vous appelle'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay"></div>
          </div>
        ))}
      </div>

      <div className="hero-content">
        {/* Éléments culturels africains décoratifs */}
        <div className="african-patterns">
          <div className="pattern-left">
            <div className="tribal-circle"></div>
            <div className="tribal-triangle"></div>
          </div>
          <div className="pattern-right">
            <div className="tribal-diamond"></div>
            <div className="tribal-wave"></div>
          </div>
        </div>

        <div className="hero-badge">
          <img src={carteMondeIcon} alt="Planète" className="badge-icon" />
          <span className="badge-text">Spécialiste Afrique</span>
        </div>

        <h1 className="hero-title">{slides[currentSlide].title}</h1>
        <p className="hero-subtitle">{slides[currentSlide].subtitle}</p>
        <div className="hero-cta">
          <button className="btn-hero" onClick={() => document.querySelector('.flight-search-section').scrollIntoView()}>
            Réserver Maintenant
          </button>
          <button className="btn-hero-outline" onClick={() => document.querySelector('.destinations-section').scrollIntoView()}>
            Découvrir les Destinations
          </button>
        </div>
      </div>

      <div className="hero-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll pour explorer</p>
      </div>
    </section>
  )
}

export default Hero
