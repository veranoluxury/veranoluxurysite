import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-label">Exclusive Hospitality</div>
        <h1 className="hero-title">Where <span className="luxury-accent">Luxury</span> Meets <span className="luxury-accent">Timeless Elegance</span></h1>
        <p className="hero-description">
          Experience the pinnacle of refined hospitality across our collection of exclusive resorts and private retreats. Each destination is meticulously crafted to offer unparalleled comfort, world-class service, and unforgettable moments.
        </p>
        <div className="hero-buttons">
          <Link to="/reservation" className="btn-primary">Book Your Stay</Link>
          <a href="#destinations" className="btn-secondary">Explore Destinations</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
