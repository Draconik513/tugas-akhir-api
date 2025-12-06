// Auth utility functions
export const authService = {
  // Get user from localStorage
  getUser: () => {
    const userData = localStorage.getItem('user')
    return userData ? JSON.parse(userData) : null
  },

  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem('token')
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    return !!(token && user)
  },

  // Save user and token to localStorage
  saveAuth: (token, user) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
  },

  // Clear auth data
  clearAuth: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  // Logout user
  logout: () => {
    authService.clearAuth()
    window.location.href = '/login'
  }
}

export default authService