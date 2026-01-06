import { useEffect, useState } from 'react'
import logo from '../assets/amak_logo.png'
import ThemeToggle from './ThemeToggle'
import './Header.css'

function Header({ onLogoClick, showBackButton, onBack, user, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [scrolled])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="header-logo" onClick={onLogoClick} style={{ cursor: 'pointer' }}>
          <img src={logo} alt="AMAK Travel Agency" className="logo-image" />
        </div>
        <nav className="header-nav" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <ThemeToggle />
          {showBackButton && (
            <button onClick={onBack} className="btn-back-header">← Retour</button>
          )}
          <a href="#destinations">Destinations</a>
          <button onClick={() => onNavigate && onNavigate('/discover')} className="nav-link-btn">
            Découvertes
          </button>
          <button onClick={() => onNavigate && onNavigate('/about')} className="nav-link-btn">
            À propos
          </button>
          {user ? (
            <button onClick={() => onNavigate && onNavigate('/dashboard')} className="btn-user-nav">
              Mon Compte
            </button>
          ) : (
            <button onClick={() => onNavigate && onNavigate('/login')} className="btn-login-nav">
              Connexion
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
