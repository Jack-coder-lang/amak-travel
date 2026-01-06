import { useState, useEffect } from 'react'
import './Testimonials.css'
import config from '../config'

function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Données par défaut en cas d'erreur ou si pas d'avis
  const defaultTestimonials = [
    {
      name: 'Marie Laurent',
      location: 'Paris, France',
      initials: 'ML',
      text: 'Un voyage extraordinaire à Bali! Le service était impeccable du début à la fin. Je recommande vivement cette agence pour vos prochaines aventures.',
      rating: 5
    },
    {
      name: 'Thomas Dubois',
      location: 'Lyon, France',
      initials: 'TD',
      text: 'Excellente expérience! Prix compétitifs et service client réactif. Mon voyage au Japon s\'est déroulé sans aucun problème.',
      rating: 5
    },
    {
      name: 'Sophie Martin',
      location: 'Marseille, France',
      initials: 'SM',
      text: 'Je voyage régulièrement et c\'est la première fois que je trouve une agence aussi professionnelle. Merci pour ces vacances de rêve aux Maldives!',
      rating: 5
    }
  ]

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      // Charger les avis 5 étoiles depuis l'API
      const response = await fetch(`${config.API_URL}/api/reviews?rating=5&limit=10`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors du chargement des témoignages')
      }

      if (data.reviews && data.reviews.length > 0) {
        // Transformer les données au format attendu
        const formattedTestimonials = data.reviews.map(review => ({
          name: review.user.name,
          location: review.destination,
          initials: review.user.initials,
          text: review.comment,
          rating: review.rating
        }))

        setTestimonials(formattedTestimonials)
      } else {
        // Si pas d'avis, utiliser les données par défaut
        setTestimonials(defaultTestimonials)
      }
    } catch (err) {
      console.error('Erreur lors du chargement des témoignages:', err)
      setError(err.message)
      // En cas d'erreur, utiliser les données par défaut
      setTestimonials(defaultTestimonials)
    } finally {
      setLoading(false)
    }
  }

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Afficher un loader pendant le chargement
  if (loading) {
    return (
      <section className="testimonials scroll-animate">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Ils Ont Voyagé Avec Nous</h2>
            <p className="section-subtitle">Chargement des témoignages...</p>
          </div>
        </div>
      </section>
    )
  }

  // Si aucun témoignage (ne devrait pas arriver grâce au fallback)
  if (testimonials.length === 0) {
    return null
  }

  return (
    <section className="testimonials scroll-animate">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Ils Ont Voyagé Avec Nous</h2>
          <p className="section-subtitle">Découvrez les expériences de nos voyageurs</p>
        </div>

        <div className="testimonial-slider">
          <button className="testimonial-nav prev" onClick={prevTestimonial}>‹</button>

          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="stars">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonials[currentTestimonial].text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonials[currentTestimonial].initials}
                </div>
                <div>
                  <h4>{testimonials[currentTestimonial].name}</h4>
                  <p>{testimonials[currentTestimonial].location}</p>
                </div>
              </div>
            </div>
          </div>

          <button className="testimonial-nav next" onClick={nextTestimonial}>›</button>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentTestimonial ? 'active' : ''}`}
              onClick={() => setCurrentTestimonial(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
