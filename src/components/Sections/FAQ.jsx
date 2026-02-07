import { useState } from 'react'

const faqItems = [
  {
    question: 'What is included in the room rate?',
    answer: 'Our room rates include luxury accommodations, daily gourmet breakfast, access to all resort amenities (fitness center, pools, spa facilities), complimentary WiFi, 24/7 concierge services, and valet parking. Select properties also include afternoon tea service and evening cocktails. Specific inclusions vary by property—please inquire about your chosen destination.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Reservations may be canceled up to 14 days prior to arrival for a full refund. Cancellations made between 7-14 days before arrival incur a 50% fee. Cancellations within 7 days of arrival are non-refundable. Peak season and special event bookings may have different policies. We recommend purchasing travel insurance for maximum flexibility.',
  },
  {
    question: 'Do you accommodate families with children?',
    answer: 'Absolutely. While VERANO LUXURY maintains an elegant, refined atmosphere, we warmly welcome families. Many properties offer dedicated children\'s programs, kid-friendly dining options, and family suites. Our concierge can arrange babysitting services, children\'s activities, and age-appropriate excursions to ensure the entire family enjoys an exceptional experience.',
  },
  {
    question: 'What dining options are available?',
    answer: 'Each property features multiple world-class dining venues, from formal fine dining restaurants to casual poolside cafes. Our award-winning chefs create seasonal menus featuring locally-sourced ingredients. In-room dining is available 24/7, and private dining experiences can be arranged. We accommodate all dietary requirements with advance notice.',
  },
  {
    question: 'Can you arrange special occasions or celebrations?',
    answer: 'We specialize in creating unforgettable celebrations. Whether it\'s a proposal, anniversary, birthday, or intimate wedding, our event specialists will curate every detail. Services include private dining venues, custom menus, floral arrangements, photography, entertainment, and more. Contact our concierge at least two weeks in advance to begin planning your special occasion.',
  },
  {
    question: 'What are your check-in and check-out times?',
    answer: 'Standard check-in is at 3:00 PM and check-out is at 12:00 PM. Early check-in and late check-out are available upon request, subject to availability. For added convenience, we offer express check-in for suite guests and members of our loyalty program. Contact us in advance if you require flexible arrival or departure times.',
  },
]

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section className="faq">
      <div className="faq-container">
        <div className="faq-header">
          <div className="section-subtitle">Questions & Answers</div>
          <h2>Frequently Asked <span className="luxury-accent">Questions</span></h2>
          <p>Find answers to common questions about reservations, amenities, and what to expect during your stay.</p>
        </div>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <div
              key={item.question}
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => handleToggle(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>
                <div className="faq-icon">
                  <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-content">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
