import { Link } from 'react-router-dom'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <img
          src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80"
          alt="Luxury resort interior"
          className="about-image"
        />
        <div className="about-content">
          <h2>A Legacy Of <span className="luxury-accent">Excellence</span></h2>
          <p className="about-text">
            VERANO LUXURY has been synonymous with exceptional hospitality for over three decades. Our collection of exclusive properties represents the pinnacle of refined elegance, where tradition meets innovation.
          </p>
          <p className="about-text">
            Each property is a testament to our commitment to creating timeless experiences. From architectural marvels to meticulously landscaped gardens, every element is designed to inspire and delight.
          </p>
          <p className="about-text">
            Our philosophy centers on personalized service, attention to detail, and an unwavering dedication to exceeding expectations. We don&apos;t just accommodate guests—we curate unforgettable journeys.
          </p>
          <div className="about-cta">
            <Link to="/reservation" className="btn-primary">Make Reservation</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
