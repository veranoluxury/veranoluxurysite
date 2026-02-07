import { useState } from 'react'
import Modal from '../Modal'

function Services() {
  const [showSeoModal, setShowSeoModal] = useState(false)
  const services = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: 'Luxury Accommodations',
      description: 'Spacious suites and private villas featuring bespoke furnishings, premium linens, and panoramic views designed for the most discerning guests.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
          <path d="M9 22v-10l6-3" />
          <path d="M9 12l6 3v10" />
        </svg>
      ),
      title: 'World-Class Dining',
      description: 'Award-winning restaurants helmed by renowned chefs, featuring seasonal menus, rare vintages, and impeccable service in stunning settings.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: 'Spa & Wellness',
      description: 'Exclusive wellness retreats offering bespoke treatments, state-of-the-art facilities, and holistic programs for complete rejuvenation.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: 'Concierge Services',
      description: 'Dedicated personal concierge available 24/7 to curate unique experiences, arrange exclusive access, and fulfill every request with precision.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      title: 'Private Events',
      description: 'Exquisite venues for intimate celebrations, corporate gatherings, and milestone occasions, tailored to perfection by our event specialists.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
          <path d="M12 1v9M12 10l-3 3M12 10l3 3" />
        </svg>
      ),
      title: 'Curated Excursions',
      description: 'Exclusive access to hidden gems, cultural landmarks, and private experiences designed to showcase the destination\'s authentic beauty.',
    },
  ]

  return (
    <section className="services" id="experiences">
      <div className="section-header">
        <div className="section-subtitle">What We Offer</div>
        <h2 className="section-title"><span className="luxury-accent">Exclusive</span> Experiences</h2>
        <p className="section-description">
          Immerse yourself in a world of refined luxury where every detail is thoughtfully curated to create exceptional moments that linger long after your departure.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <div key={service.title} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
            <button type="button" className="service-link" onClick={() => setShowSeoModal(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}>
              Discover More →
            </button>
          </div>
        ))}
      </div>

      <Modal isOpen={showSeoModal} onClose={() => setShowSeoModal(false)} title="Demo Notice">
        <p className="modal-body">
          On your real site, these links will point to dedicated pages for each service, which helps with SEO and provides a better user experience.
        </p>
        <div className="modal-actions">
          <button type="button" className="btn-primary" onClick={() => setShowSeoModal(false)}>
            Got it
          </button>
        </div>
      </Modal>
    </section>
  )
}

export default Services
