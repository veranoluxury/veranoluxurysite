import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer id="contact">
      <div className="footer-container">
        <div className="footer-section">
          <h4>VERANO<span style={{ color: 'var(--accent-gold)' }}>LUXURY</span></h4>
          <p>Elevating hospitality to an art form. Your journey to exceptional experiences begins here.</p>
        </div>
        <div className="footer-section">
          <h4>Experiences</h4>
          <ul className="footer-links">
            <li><Link to="/#experiences">Accommodations</Link></li>
            <li><Link to="/#experiences">Dining</Link></li>
            <li><Link to="/#experiences">Spa & Wellness</Link></li>
            <li><Link to="/#experiences">Private Events</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <ul className="footer-links">
            <li><Link to="/#about">About Us</Link></li>
            <li><Link to="/#about">Our Story</Link></li>
            <li><Link to="/#contact">Careers</Link></li>
            <li><Link to="/#contact">Press</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Luxury Hospitality Group<br />Grand Plaza Suite 1000<br />Monaco, MC 98000</p>
          <p style={{ marginTop: '1.5rem' }}>
            Reservations: +377 99 999-9999<br />Email: reservations@veranoluxury.com
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 VERANO LUXURY. All Rights Reserved. | Privacy Policy | Terms &amp; Conditions</p>
      </div>
    </footer>
  )
}

export default Footer
