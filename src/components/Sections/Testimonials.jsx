const testimonials = [
  {
    text: '"An absolutely extraordinary experience. From the moment we arrived, every detail was perfection. The staff anticipated our every need, the accommodations were stunning, and the dining was Michelin-worthy. We\'ve traveled the world, and VERANO LUXURY stands alone."',
    initials: 'EC',
    name: 'Elizabeth Chen',
    role: 'Azure Coast Resort Guest',
  },
  {
    text: '"The Alpine Sanctuary exceeded all expectations. The views were breathtaking, the spa was world-class, and our concierge arranged the most incredible private excursions. This is hospitality elevated to an art form. We\'re already planning our return."',
    initials: 'JM',
    name: 'James Morrison',
    role: 'Alpine Sanctuary Guest',
  },
  {
    text: '"Pure luxury in every sense. The Island Oasis provided the perfect escape—pristine beaches, impeccable service, and an atmosphere of refined elegance. VERANO LUXURY has redefined our expectations for five-star hospitality. Simply magnificent."',
    initials: 'SA',
    name: 'Sophia Anderson',
    role: 'Island Oasis Guest',
  },
]

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="section-header">
        <div className="section-subtitle">Guest Experiences</div>
        <h2 className="section-title">What Our <span className="luxury-accent">Guests</span> Say</h2>
        <p className="section-description">
          Discover why discerning travelers from around the world choose VERANO LUXURY for their most memorable escapes.
        </p>
      </div>
      <div className="testimonials-container">
        {testimonials.map((t) => (
          <div key={t.initials} className="testimonial-card">
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
              <div className="author-avatar">{t.initials}</div>
              <div className="author-info">
                <h5>{t.name}</h5>
                <p>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
