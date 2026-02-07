import { useEffect } from 'react'
import Hero from '../components/Sections/Hero'
import Services from '../components/Sections/Services'
import About from '../components/Sections/About'
import Portfolio from '../components/Sections/Portfolio'
import StatsBar from '../components/Sections/StatsBar'
import Testimonials from '../components/Sections/Testimonials'
import FAQ from '../components/Sections/FAQ'
import CTASection from '../components/Sections/CTASection'

function HomePage() {
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash?.slice(1)
      if (hash) {
        const el = document.getElementById(hash)
        if (el) {
          const header = document.querySelector('header')
          const offset = header ? header.offsetHeight : 0
          const top = el.getBoundingClientRect().top + window.scrollY - offset
          window.scrollTo({ top, behavior: 'smooth' })
        }
      }
    }
    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    const handleAnchorClick = (e) => {
      const href = e.target.closest('a')?.getAttribute('href')
      if (href?.startsWith('#') && href.length > 1) {
        const id = href.slice(1)
        const el = document.getElementById(id)
        if (el) {
          e.preventDefault()
          const header = document.querySelector('header')
          const offset = header ? header.offsetHeight : 0
          const top = el.getBoundingClientRect().top + window.scrollY - offset
          window.scrollTo({ top, behavior: 'smooth' })
        }
      }
    }
    document.addEventListener('click', handleAnchorClick)
    return () => {
      window.removeEventListener('hashchange', scrollToHash)
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])

  return (
    <>
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <StatsBar />
      <Testimonials />
      <FAQ />
      <CTASection />
    </>
  )
}

export default HomePage
