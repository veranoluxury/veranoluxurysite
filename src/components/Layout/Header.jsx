import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const headerRef = useRef(null)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <header ref={headerRef}>
      <div className="header-container">
        <Link to="/" className="logo">
          VERANO<span className="logo-accent">LUXURY</span>
        </Link>
        <nav className="nav-menu">
          <Link to="/#experiences" onClick={closeMobileMenu}>Experiences</Link>
          <Link to="/#destinations" onClick={closeMobileMenu}>Destinations</Link>
          <Link to="/#about" onClick={closeMobileMenu}>About</Link>
          <Link to="/#destinations" onClick={closeMobileMenu}>Gallery</Link>
          <Link to="/#contact" onClick={closeMobileMenu}>Contact</Link>
        </nav>
        <Link to="/reservation" className="cta-header">Make Reservation</Link>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/#experiences" onClick={closeMobileMenu}>Experiences</Link>
          <Link to="/#destinations" onClick={closeMobileMenu}>Destinations</Link>
          <Link to="/#about" onClick={closeMobileMenu}>About</Link>
          <Link to="/#destinations" onClick={closeMobileMenu}>Gallery</Link>
          <Link to="/#contact" onClick={closeMobileMenu}>Contact</Link>
          <Link to="/reservation" className="mobile-cta" onClick={closeMobileMenu}>
            Make Reservation
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
