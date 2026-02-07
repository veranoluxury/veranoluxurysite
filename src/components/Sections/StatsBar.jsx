import { useEffect, useRef } from 'react'

const stats = [
  { target: 25, suffix: '+', label: 'Exclusive Properties' },
  { target: 50000, suffix: '+', label: 'Satisfied Guests' },
  { target: 35, suffix: '+', label: 'Years Excellence' },
  { target: 98, suffix: '%', label: 'Guest Satisfaction' },
]

function StatItem({ target, suffix, label }) {
  const elRef = useRef(null)
  const animatedRef = useRef(false)

  useEffect(() => {
    const el = elRef.current
    if (!el || animatedRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || animatedRef.current) return
          animatedRef.current = true
          const duration = 2000
          const startTime = Date.now()

          const update = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            const easeOutQuart = 1 - (1 - progress) ** 4
            const current = Math.floor(target * easeOutQuart)
            el.textContent = current + suffix
            if (progress < 1) requestAnimationFrame(update)
            else el.textContent = target + suffix
          }
          update()
        })
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, suffix])

  return (
    <div className="stat-item">
      <div ref={elRef} className="stat-number" data-target={target} data-suffix={suffix}>
        0
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

function StatsBar() {
  return (
    <section className="stats-bar">
      <div className="stats-container">
        {stats.map((stat) => (
          <StatItem
            key={stat.label}
            target={stat.target}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  )
}

export default StatsBar
