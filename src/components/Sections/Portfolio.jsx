import { Link, useNavigate } from 'react-router-dom'

const destinations = [
  {
    id: 'azure',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    category: 'Coastal',
    title: 'Azure Coast Resort',
    description: 'Mediterranean elegance meets contemporary luxury',
  },
  {
    id: 'alpine',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
    category: 'Mountain',
    title: 'Alpine Sanctuary',
    description: 'Secluded mountain escape with breathtaking vistas',
  },
  {
    id: 'island',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    category: 'Tropical',
    title: 'Island Oasis',
    description: 'Private island paradise with pristine beaches',
  },
  {
    id: 'desert',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    category: 'Desert',
    title: 'Desert Mirage',
    description: 'Oasis of luxury in the heart of the desert',
  },
]

function Portfolio() {
  const navigate = useNavigate()

  const handleDestinationClick = (id) => {
    navigate(`/reservation?destination=${id}`)
  }

  return (
    <section className="portfolio" id="destinations">
      <div className="section-header">
        <div className="section-subtitle">Our Properties</div>
        <h2 className="section-title"><span className="luxury-accent">Destinations</span></h2>
        <p className="section-description">
          Explore our handpicked collection of exclusive resorts, each offering a unique perspective on luxury hospitality in the world&apos;s most sought-after locations.
        </p>
      </div>
      <div className="portfolio-grid">
        {destinations.map((dest) => (
          <div
            key={dest.id}
            className="portfolio-item"
            onClick={() => handleDestinationClick(dest.id)}
            onKeyDown={(e) => e.key === 'Enter' && handleDestinationClick(dest.id)}
            role="button"
            tabIndex={0}
          >
            <img src={dest.image} alt={dest.title} />
            <div className="portfolio-overlay">
              <div className="portfolio-category">{dest.category}</div>
              <h3 className="portfolio-title">{dest.title}</h3>
              <p className="portfolio-description">{dest.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="portfolio-cta">
        <Link to="/reservation" className="btn-primary">Make Reservation</Link>
      </div>
    </section>
  )
}

export default Portfolio
