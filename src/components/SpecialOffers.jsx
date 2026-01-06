import './SpecialOffers.css'

function SpecialOffers() {
  const offers = [
    {
      badge: '-40%',
      destination: 'Thaïlande',
      duration: '10 jours / 9 nuits',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80',
      includes: ['Vol A/R', 'Hôtel 4*', 'Petit-déjeuner']
    },
    {
      badge: '-35%',
      destination: 'Égypte',
      duration: '8 jours / 7 nuits',
      image: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
      includes: ['Vol A/R', 'Hôtel 5*', 'All inclusive']
    },
    {
      badge: '-50%',
      destination: 'Grèce',
      duration: '7 jours / 6 nuits',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
      includes: ['Vol A/R', 'Hôtel 4*', 'Demi-pension']
    }
  ]

  return (
    <section className="special-offers scroll-animate">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Offres Spéciales</h2>
          <p className="section-subtitle">Profitez de nos meilleures promotions du moment</p>
        </div>

        <div className="offers-grid">
          {offers.map((offer, index) => (
            <div key={index} className="offer-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="offer-badge">{offer.badge}</div>
              <div className="offer-image" style={{ backgroundImage: `url(${offer.image})` }}></div>
              <div className="offer-content">
                <h3>{offer.destination}</h3>
                <p className="offer-duration">{offer.duration}</p>
                <ul className="offer-includes">
                  {offer.includes.map((item, i) => (
                    <li key={i}>✓ {item}</li>
                  ))}
                </ul>
                <button className="btn-book">Réserver Maintenant</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpecialOffers
