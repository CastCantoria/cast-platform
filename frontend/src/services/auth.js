import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

class AuthService {
  constructor() {
    this.token = localStorage.getItem('token');
    this.user = JSON.parse(localStorage.getItem('user') || 'null');
    
    if (this.token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
    }
  }

  async login(email, password) {
    try {
      console.log('🔄 Tentative de connexion pour:', email);
      
      const response = await api.post('/auth/login', { 
        email, 
        password 
      });
      
      console.log('✅ Connexion réussie:', response.data.user.email);
      
      this.setAuthData(response.data.token, response.data.user);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de connexion:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Erreur de connexion';
      throw new Error(errorMessage);
    }
  }

  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Erreur lors de l\'inscription';
      throw new Error(errorMessage);
    }
  }

  setAuthData(token, user) {
    this.token = token;
    this.user = user;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  logout() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete api.defaults.headers.common['Authorization'];
    window.location.href = '/login';
  }

  getToken() {
    return this.token;
  }

  getUser() {
    return this.user;
  }

  isAuthenticated() {
    return !!this.token;
  }

  isAdmin() {
    return this.user?.role === 'ADMIN' || this.user?.role === 'SUPER_ADMIN';
  }

  async getCurrentUser() {
    if (!this.token) {
      return null;
    }

    try {
      const response = await api.get('/auth/me');
      this.user = response.data.user;
      localStorage.setItem('user', JSON.stringify(response.data.user));
      return response.data.user;
    } catch (error) {
      console.error('Erreur récupération utilisateur:', error);
      this.logout();
      return null;
    }
  }
}

const authService = new AuthService();
export { authService };