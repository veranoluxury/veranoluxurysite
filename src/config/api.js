// API endpoint configuration for form submissions, etc.
const API_BASE = import.meta.env.VITE_API_URL || '/api'

export const api = {
  submitReservation: `${API_BASE}/reservations`,
}
