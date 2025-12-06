// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3333';

// Public API service (no authentication required)
export const publicAPI = {
  // Weather endpoints
  getWeather: (city = 'Jakarta') => {
    return axios.get(`${API_BASE_URL}/api/weather`, {
      params: { city }
    });
  },
  
  getWeatherForecast: (city = 'Jakarta') => {
    return axios.get(`${API_BASE_URL}/api/weather-forecast`, {
      params: { city }
    });
  }
};

// Service untuk internal API (dengan authentication)
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request interceptor untuk menambahkan token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor untuk handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/login', credentials),
  register: (userData) => api.post('/register', userData),
  getProfile: () => api.get('/profile'),
};

export const notesAPI = {
  getAll: () => api.get('/notes'),
  create: (noteData) => api.post('/notes', noteData),
  update: (id, noteData) => api.put(`/notes/${id}`, noteData),
  delete: (id) => api.delete(`/notes/${id}`),
  togglePin: (id) => api.patch(`/notes/${id}/pin`),
};

// Wikipedia API service (public, no auth required)
export const wikipediaAPI = {
  // GET - Search Wikipedia articles
  search: (query, limit = 10) => {
    return axios.get(`${API_BASE_URL}/wikipedia/search`, {
      params: { query, limit },
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  },
  
  // GET - Get article summary
  getSummary: (title) => {
    return axios.get(`${API_BASE_URL}/wikipedia/summary`, {
      params: { title },
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  },
  
  // GET - Get random article
  getRandom: () => {
    return axios.get(`${API_BASE_URL}/wikipedia/random`, {
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  },
  
  // GET - Get article media/images
  getMedia: (title) => {
    return axios.get(`${API_BASE_URL}/wikipedia/media`, {
      params: { title }
    });
  },
  
  // POST - Create note with Wikipedia content
  createNoteWithWiki: (noteData, wikipediaTitle) => {
    return api.post('/notes/with-wikipedia', {
      ...noteData,
      wikipediaTitle
    });
  },
  
  // PUT - Update note with Wikipedia content
  updateNoteWithWiki: (noteId, noteData, wikipediaTitle) => {
    return api.put(`/notes/${noteId}/with-wikipedia`, {
      ...noteData,
      wikipediaTitle
    });
  },
  
  // DELETE - Remove Wikipedia content from note
  removeWikiFromNote: (noteId) => {
    return api.delete(`/notes/${noteId}/wikipedia`);
  }
};

export default api;