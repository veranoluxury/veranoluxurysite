import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Modal from '../components/Modal'

const STEP_TEMPLATES = {
  accommodation: {
    step2: {
      title: 'Select Destination',
      description: 'Choose your preferred property',
      options: [
        { value: 'azure', label: 'Azure Coast Resort', sublabel: 'Mediterranean Elegance' },
        { value: 'alpine', label: 'Alpine Sanctuary', sublabel: 'Swiss Alps Retreat' },
        { value: 'island', label: 'Island Oasis', sublabel: 'Maldives Paradise' },
        { value: 'desert', label: 'Desert Mirage', sublabel: 'Dubai Luxury' }
      ],
      inputName: 'destination'
    },
    step3: {
      title: 'Select Dates',
      description: 'When would you like to stay?',
      fields: [
        { type: 'date', name: 'checkin', label: 'Check-in Date' },
        { type: 'date', name: 'checkout', label: 'Check-out Date' }
      ]
    },
    step4: {
      title: 'Room Preferences',
      description: 'Tell us about your accommodation needs',
      options: [
        { value: 'suite', label: 'Luxury Suite' },
        { value: 'villa', label: 'Private Villa' },
        { value: 'penthouse', label: 'Penthouse Suite' }
      ],
      inputName: 'roomType'
    }
  },
  dining: {
    step2: {
      title: 'Select Location',
      description: 'Where would you like to dine?',
      options: [
        { value: 'azure', label: 'Azure Coast Resort' },
        { value: 'alpine', label: 'Alpine Sanctuary' },
        { value: 'island', label: 'Island Oasis' },
        { value: 'desert', label: 'Desert Mirage' },
        { value: 'london', label: 'London' }
      ],
      inputName: 'location'
    },
    step3: {
      title: 'Dining Date',
      description: 'When would you like to dine?',
      fields: [
        { type: 'date', name: 'diningDate', label: 'Reservation Date' },
        { type: 'time', name: 'diningTime', label: 'Preferred Time' }
      ]
    },
    step4: {
      title: 'Party Size',
      description: 'How many guests?',
      options: [
        { value: '2', label: '2 Guests' },
        { value: '4', label: '4 Guests' },
        { value: '6', label: '6 Guests' },
        { value: '8plus', label: '8+ Guests (Private Dining)' }
      ],
      inputName: 'partySize'
    }
  },
  spa: {
    step2: {
      title: 'Select Location',
      description: 'Choose your spa destination',
      options: [
        { value: 'azure', label: 'Azure Coast Resort Spa' },
        { value: 'alpine', label: 'Alpine Sanctuary Spa' },
        { value: 'island', label: 'Island Oasis Spa' },
        { value: 'desert', label: 'Desert Mirage Spa' }
      ],
      inputName: 'spaLocation'
    },
    step3: {
      title: 'Treatment Preferences',
      description: 'What type of treatment interests you?',
      options: [
        { value: 'massage', label: 'Therapeutic Massage' },
        { value: 'facial', label: 'Luxury Facial' },
        { value: 'package', label: 'Full Day Package' },
        { value: 'wellness', label: 'Wellness Program' }
      ],
      inputName: 'treatment'
    },
    step4: {
      title: 'Preferred Date',
      description: 'When would you like your treatment?',
      fields: [
        { type: 'date', name: 'treatmentDate', label: 'Treatment Date' }
      ]
    }
  },
  concierge: {
    step2: {
      title: 'Select Location',
      description: 'Where do you need concierge services?',
      options: [
        { value: 'azure', label: 'Azure Coast Resort' },
        { value: 'alpine', label: 'Alpine Sanctuary' },
        { value: 'island', label: 'Island Oasis' },
        { value: 'desert', label: 'Desert Mirage' },
        { value: 'london', label: 'London' }
      ],
      inputName: 'conciergeLocation'
    },
    step3: {
      title: 'Service Type',
      description: 'What can we assist you with?',
      options: [
        { value: 'transportation', label: 'Private Transportation' },
        { value: 'tickets', label: 'Event Tickets & Reservations' },
        { value: 'shopping', label: 'Personal Shopping' },
        { value: 'custom', label: 'Custom Request' }
      ],
      inputName: 'serviceType'
    },
    step4: {
      title: 'When Do You Need This?',
      description: 'Select your preferred date',
      fields: [
        { type: 'date', name: 'serviceDate', label: 'Service Date' }
      ]
    }
  },
  events: {
    step2: {
      title: 'Select Venue',
      description: 'Where would you like to host your event?',
      options: [
        { value: 'azure', label: 'Azure Coast Resort' },
        { value: 'alpine', label: 'Alpine Sanctuary' },
        { value: 'island', label: 'Island Oasis' },
        { value: 'desert', label: 'Desert Mirage' },
        { value: 'london', label: 'London Venue' }
      ],
      inputName: 'eventVenue'
    },
    step3: {
      title: 'Event Type',
      description: 'What kind of event are you planning?',
      options: [
        { value: 'wedding', label: 'Wedding' },
        { value: 'corporate', label: 'Corporate Event' },
        { value: 'celebration', label: 'Private Celebration' },
        { value: 'other', label: 'Other Event' }
      ],
      inputName: 'eventType'
    },
    step4: {
      title: 'Event Details',
      description: 'Tell us about your event',
      fields: [
        { type: 'date', name: 'eventDate', label: 'Event Date' },
        { type: 'number', name: 'guestCount', label: 'Expected Guest Count', placeholder: 'Number of guests' }
      ]
    }
  },
  excursions: {
    step2: {
      title: 'Select Destination',
      description: 'Where would you like to explore?',
      options: [
        { value: 'azure', label: 'Azure Coast Region' },
        { value: 'alpine', label: 'Alpine Region' },
        { value: 'island', label: 'Island & Marine' },
        { value: 'desert', label: 'Desert & Dunes' },
        { value: 'london', label: 'London & UK' }
      ],
      inputName: 'excursionDestination'
    },
    step3: {
      title: 'Excursion Type',
      description: 'What type of experience interests you?',
      options: [
        { value: 'cultural', label: 'Cultural & Historical' },
        { value: 'adventure', label: 'Adventure & Sports' },
        { value: 'culinary', label: 'Culinary Tours' },
        { value: 'nature', label: 'Nature & Wildlife' }
      ],
      inputName: 'excursionType'
    },
    step4: {
      title: 'Preferred Date',
      description: 'When would you like this excursion?',
      fields: [
        { type: 'date', name: 'excursionDate', label: 'Excursion Date' }
      ]
    }
  }
}

const SERVICE_OPTIONS = [
  { value: 'accommodation', label: 'Luxury Accommodations', icon: 'location' },
  { value: 'dining', label: 'World-Class Dining', icon: 'dining' },
  { value: 'spa', label: 'Spa & Wellness', icon: 'spa' },
  { value: 'concierge', label: 'Concierge Services', icon: 'concierge' },
  { value: 'events', label: 'Private Events', icon: 'events' },
  { value: 'excursions', label: 'Curated Excursions', icon: 'location' }
]

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="9 12 12 15 16 10" />
  </svg>
)
const LocationIcon = () => (
  <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

function ReservationPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const destinationParam = searchParams.get('destination')
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const totalSteps = 6

  const serviceParam = searchParams.get('service')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (serviceParam && STEP_TEMPLATES[serviceParam]) {
      setSelectedService(serviceParam)
      const serviceRadio = document.querySelector(`input[name="service"][value="${serviceParam}"]`)
      if (serviceRadio) {
        serviceRadio.checked = true
        serviceRadio.closest('.reservation-option-button')?.classList.add('selected')
      }
      if (destinationParam && serviceParam === 'accommodation') {
        setCurrentStep(2)
        setTimeout(() => {
          const destRadio = document.querySelector(`input[name="destination"][value="${destinationParam}"]`)
          if (destRadio) {
            destRadio.checked = true
            destRadio.closest('.reservation-option-button')?.classList.add('selected')
            setCurrentStep(3)
          }
        }, 100)
      }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const progress = (currentStep / totalSteps) * 100

  const buildDynamicStep = (stepNum) => {
    const template = STEP_TEMPLATES[selectedService]?.[`step${stepNum}`]
    if (!template) return null

    if (template.options) {
      return (
        <div className="reservation-option-buttons">
          {template.options.map((opt) => (
            <label key={opt.value} className="reservation-option-button" onClick={handleOptionClick}>
              <input type="radio" name={template.inputName} value={opt.value} required />
              <span className="reservation-option-label">
                <CheckIcon />
                <span>
                  {opt.label}
                  {opt.sublabel && <><br /><small style={{ fontSize: '0.85em', opacity: 0.7 }}>{opt.sublabel}</small></>}
                </span>
              </span>
            </label>
          ))}
        </div>
      )
    }

    return (
      <div>
        {template.fields.map((field) => (
          <div key={field.name} className="reservation-form-group">
            <label htmlFor={field.name}>{field.label} *</label>
            <input
              type={field.type}
              id={field.name}
              name={field.name}
              placeholder={field.placeholder}
              required
            />
          </div>
        ))}
      </div>
    )
  }

  const validateCurrentStep = () => {
    const stepEl = document.querySelector(`[data-step="${currentStep}"]`)
    if (!stepEl) return true
    const required = stepEl.querySelectorAll('[required]')
    let valid = true
    required.forEach((field) => {
      if (field.type === 'radio') {
        const group = stepEl.querySelectorAll(`input[name="${field.name}"]`)
        const checked = Array.from(group).some((r) => r.checked)
        if (!checked) {
          valid = false
          group.forEach((r) => {
            const btn = r.closest('.reservation-option-button')
            if (btn) btn.style.borderColor = '#d4af37'
          })
        }
      } else if (!field.value) {
        valid = false
        field.style.borderColor = '#d4af37'
      }
    })
    return valid
  }

  const nextStep = () => {
    if (!validateCurrentStep()) return

    if (currentStep === 1) {
      const serviceRadio = document.querySelector('input[name="service"]:checked')
      if (serviceRadio) setSelectedService(serviceRadio.value)
    }

    if (currentStep < totalSteps) {
      setCurrentStep((s) => s + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const submitForm = () => {
    if (validateCurrentStep()) {
      setCurrentStep((s) => s + 1)
      setTimeout(() => setShowSuccessModal(true), 500)
    }
  }

  const handleOptionClick = useCallback((e) => {
    const btn = e.currentTarget
    const radio = btn.querySelector('input[type="radio"]')
    const name = radio?.name
    if (!name) return
    btn.closest('.reservation-form-step')?.querySelectorAll(`input[name="${name}"]`).forEach((r) => {
      r.closest('.reservation-option-button')?.classList.remove('selected')
      r.closest('.reservation-option-button')?.style?.removeProperty('border-color')
    })
    btn.classList.add('selected')
    if (radio) radio.checked = true
  }, [])

  if (showSuccessModal) {
    return (
      <Modal isOpen onClose={() => navigate('/')} showClose={false}>
        <div className="success-modal">
          <div className="success-icon-circle">
            <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className="modal-title">Reservation Request Received</h3>
          <p className="modal-body">
            Thank you for choosing VERANO LUXURY. Our reservations team will contact you within 24 hours to confirm your booking and discuss any additional details.
          </p>
          <p className="modal-body" style={{ marginBottom: '2rem' }}>
            We look forward to welcoming you to an extraordinary experience.
          </p>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Back to Website
          </Link>
        </div>
      </Modal>
    )
  }

  return (
    <main className="reservation-page">
      <div className="reservation-form-wrapper">
        <div className="reservation-form-container">
          <div className="reservation-progress-bar">
            <div className="reservation-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {/* Step 1 */}
          <div className={`reservation-form-step ${currentStep === 1 ? 'active' : ''}`} data-step="1">
            <h3>Select Your Experience</h3>
            <p>Choose the service you&apos;d like to reserve</p>
            <div className="reservation-option-buttons">
              {SERVICE_OPTIONS.map((opt) => (
                <label key={opt.value} className="reservation-option-button" onClick={handleOptionClick}>
                  <input type="radio" name="service" value={opt.value} required />
                  <span className="reservation-option-label">
                    <LocationIcon />
                    <span>{opt.label}</span>
                  </span>
                </label>
              ))}
            </div>
            <div className="reservation-form-buttons">
              <button type="button" className="reservation-btn reservation-btn-primary" onClick={nextStep}>
                Next
              </button>
            </div>
          </div>

          {/* Steps 2-4 dynamic */}
          {[2, 3, 4].map((stepNum) => (
            <div
              key={stepNum}
              className={`reservation-form-step ${currentStep === stepNum ? 'active' : ''}`}
              data-step={stepNum}
            >
              {selectedService && STEP_TEMPLATES[selectedService]?.[`step${stepNum}`] && (
                <>
                  <h3>{STEP_TEMPLATES[selectedService][`step${stepNum}`].title}</h3>
                  <p>{STEP_TEMPLATES[selectedService][`step${stepNum}`].description}</p>
                  {buildDynamicStep(stepNum)}
                  <div className="reservation-form-buttons">
                    <button type="button" className="reservation-btn reservation-btn-secondary" onClick={prevStep}>
                      Back
                    </button>
                    <button type="button" className="reservation-btn reservation-btn-primary" onClick={nextStep}>
                      Next
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}

          {/* Step 5: Contact */}
          <div className={`reservation-form-step ${currentStep === 5 ? 'active' : ''}`} data-step="5">
            <h3>Your Details</h3>
            <p>Please provide your contact information</p>
            <div className="reservation-form-group">
              <label htmlFor="name">Full Name *</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="reservation-form-group">
              <label htmlFor="email">Email Address *</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="reservation-form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input type="tel" id="phone" name="phone" required />
            </div>
            <div className="reservation-form-group">
              <label htmlFor="message">Special Requests (Optional)</label>
              <textarea id="message" name="message" placeholder="Any special requirements or preferences..." />
            </div>
            <div className="reservation-form-buttons">
              <button type="button" className="reservation-btn reservation-btn-secondary" onClick={prevStep}>
                Back
              </button>
              <button type="button" className="reservation-btn reservation-btn-primary" onClick={submitForm}>
                Submit Request
              </button>
            </div>
          </div>

          {/* Step 6: Placeholder - success handled by modal */}
          <div className={`reservation-form-step ${currentStep === 6 ? 'active' : ''}`} data-step="6" />
        </div>
      </div>
    </main>
  )
}

export default ReservationPage
