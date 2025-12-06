// API Constants
export const API_BASE_URL = 'http://localhost:3333'

// Note Categories
export const NOTE_CATEGORIES = [
  'General',
  'Work', 
  'Personal',
  'Ideas',
  'Study'
]

// Routes
export const ROUTES = {
  HOME: '/home',
  LOGIN: '/login',
  REGISTER: '/register',
  NOTES: '/notes',
  ROOT: '/'
}

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user'
}

// Bootstrap Colors for Stats Cards
export const STATS_COLORS = {
  TOTAL_NOTES: 'primary',
  PINNED_NOTES: 'warning', 
  CATEGORIES: 'success'
}

export default {
  API_BASE_URL,
  NOTE_CATEGORIES,
  ROUTES,
  STORAGE_KEYS,
  STATS_COLORS
}