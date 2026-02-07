import { Link } from 'react-router-dom'

function CTASection() {
  return (
    <section className="cta-section" id="reservation">
      <div className="cta-content">
        <h2>Begin Your <span className="luxury-accent">Journey</span> Of <span className="luxury-accent">Elegance</span></h2>
        <p>
          Allow us to craft an extraordinary experience tailored to your desires. Contact our reservations team to discover your perfect escape.
        </p>
        <Link to="/reservation" className="btn-primary">Reserve Your Stay</Link>
      </div>
    </section>
  )
}

export default CTASection
