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

// ==================== API D'AUTHENTIFICATION ====================
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  verifyToken: () => api.get('/auth/verify'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
};

// ==================== API DES ÉVÉNEMENTS ====================
export const eventsAPI = {
  getUpcoming: () => api.get('/events/upcoming'),
  getAll: () => api.get('/events'),
  create: (eventData) => api.post('/events', eventData),
  getById: (id) => api.get(`/events/${id}`),
  update: (id, eventData) => api.put(`/events/${id}`, eventData),
  delete: (id) => api.delete(`/events/${id}`),
};

// ==================== API DES MÉDIAS ====================
export const mediaAPI = {
  getAllMedia: () => api.get('/media'),
  getMediaById: (id) => api.get(`/media/${id}`),
  uploadMedia: (formData) => api.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteMedia: (id) => api.delete(`/media/${id}`)
};

// ==================== API DES MEMBRES ====================
export const membersAPI = {
  getAll: () => api.get('/members'),
  getById: (id) => api.get(`/members/${id}`),
  update: (id, memberData) => api.put(`/members/${id}`, memberData),
  delete: (id) => api.delete(`/members/${id}`),
  create: (memberData) => api.post('/members', memberData),
};

// ==================== API DES POSTS ====================
export const postsAPI = {
  getAll: () => api.get('/posts'),
  getPublished: () => api.get('/posts/published'),
  create: (postData) => api.post('/posts', postData),
  getById: (id) => api.get(`/posts/${id}`),
  update: (id, postData) => api.put(`/posts/${id}`, postData),
  delete: (id) => api.delete(`/posts/${id}`),
};

// ==================== API DES PAGES ====================
export const pagesAPI = {
  getAll: () => api.get('/pages'),
  getBySlug: (slug) => api.get(`/pages/${slug}`),
  create: (pageData) => api.post('/pages', pageData),
  update: (id, pageData) => api.put(`/pages/${id}`, pageData),
  delete: (id) => api.delete(`/pages/${id}`),
};

// ==================== API UPLOAD ====================
export const uploadAPI = {
  uploadFile: (formData) => api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  uploadImage: (formData) => api.post('/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

// ==================== FONCTIONS D'ACCÈS DIRECT (pour compatibilité) ====================

// Authentification
export const login = (email, password) => authAPI.login(email, password);
export const register = (userData) => authAPI.register(userData);
export const verifyToken = () => authAPI.verifyToken();
export const updateProfile = (profileData) => authAPI.updateProfile(profileData);

// Événements
export const getUpcoming = () => eventsAPI.getUpcoming();
export const getAllEvents = () => eventsAPI.getAll();
export const createEvent = (eventData) => eventsAPI.create(eventData);
export const getEventById = (id) => eventsAPI.getById(id);
export const updateEvent = (id, eventData) => eventsAPI.update(id, eventData);
export const deleteEvent = (id) => eventsAPI.delete(id);

// Médias
export const getAllMedia = () => mediaAPI.getAllMedia();
export const getMediaById = (id) => mediaAPI.getMediaById(id);
export const uploadMedia = (formData) => mediaAPI.uploadMedia(formData);
export const deleteMedia = (id) => mediaAPI.deleteMedia(id);

// Membres
export const getAllMembers = () => membersAPI.getAll();
export const getMemberById = (id) => membersAPI.getById(id);
export const updateMember = (id, memberData) => membersAPI.update(id, memberData);
export const deleteMember = (id) => membersAPI.delete(id);
export const createMember = (memberData) => membersAPI.create(memberData);

// Posts
export const getAllPosts = () => postsAPI.getAll();
export const getPublishedPosts = () => postsAPI.getPublished();
export const createPost = (postData) => postsAPI.create(postData);
export const getPostById = (id) => postsAPI.getById(id);
export const updatePost = (id, postData) => postsAPI.update(id, postData);
export const deletePost = (id) => postsAPI.delete(id);

// Pages
export const getAllPages = () => pagesAPI.getAll();
export const getPageBySlug = (slug) => pagesAPI.getBySlug(slug);
export const createPage = (pageData) => pagesAPI.create(pageData);
export const updatePage = (id, pageData) => pagesAPI.update(id, pageData);
export const deletePage = (id) => pagesAPI.delete(id);

// Upload
export const uploadFile = (formData) => uploadAPI.uploadFile(formData);
export const uploadImage = (formData) => uploadAPI.uploadImage(formData);

export default api;