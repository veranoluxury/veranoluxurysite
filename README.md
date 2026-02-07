# VERANO LUXURY - Premium Hospitality React Site

React conversion of the premium hospitality website. Built with Vite, React Router, and global CSS.

## Structure

- `src/components/Layout/` — Header, Footer
- `src/components/Sections/` — Hero, Services, About, Portfolio, StatsBar, Testimonials, FAQ, CTASection
- `src/pages/` — HomePage, ReservationPage
- `src/styles/globals.css` — Global component styles
- `src/index.css` — Base styles and CSS variables
- `src/config/api.js` — API configuration

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Routes

- `/` — Home (Hero, Services, About, Destinations, Stats, Testimonials, FAQ, CTA)
- `/reservation` — Reservation placeholder (optional query: `?destination=azure|alpine|island|desert`)
