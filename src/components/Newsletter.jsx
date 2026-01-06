import { useState } from 'react'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Merci de votre inscription! ' + email)
    setEmail('')
  }

  return (
    <section className="newsletter scroll-animate">
      <div className="container">
        <div className="newsletter-content">
          <div className="newsletter-text">
            <h2>Restez Informé de Nos Meilleures Offres</h2>
            <p>Inscrivez-vous à notre newsletter et recevez en exclusivité nos promotions et bons plans voyage</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">S'abonner</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
