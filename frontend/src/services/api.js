import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token aux requêtes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs d'authentification
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API d'authentification
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  verifyToken: () => api.get('/auth/verify'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
};

// API des événements
export const eventsAPI = {
  getUpcoming: () => api.get('/events/upcoming'),
  getAll: () => api.get('/events'),
  create: (eventData) => api.post('/events', eventData),
};

// API des médias - AJOUTÉE
export const mediaAPI = {
  getAllMedia: () => api.get('/media'),
  getMediaById: (id) => api.get(`/media/${id}`),
  uploadMedia: (formData) => api.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteMedia: (id) => api.delete(`/media/${id}`)
};

// API des membres
export const membersAPI = {
  getAll: () => api.get('/members'),
  getById: (id) => api.get(`/members/${id}`),
  update: (id, memberData) => api.put(`/members/${id}`, memberData),
};

// API des posts
export const postsAPI = {
  getAll: () => api.get('/posts'),
  getPublished: () => api.get('/posts/published'),
  create: (postData) => api.post('/posts', postData),
};

// API des pages
export const pagesAPI = {
  getAll: () => api.get('/pages'),
  getBySlug: (slug) => api.get(`/pages/${slug}`),
};

export default api;