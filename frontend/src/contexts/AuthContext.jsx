import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setLoading(false);
        return;
      }

      // Vérifier auprès de l'API si le token est toujours valide
      const response = await authAPI.verifyToken();
      
      if (response.data.valid) {
        const userData = response.data.user;
        setCurrentUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(userData));
      } else {
        // Token invalide, déconnecter
        logout();
      }
    } catch (error) {
      console.error('Erreur vérification auth:', error);
      // En cas d'erreur, on déconnecte pour être sûr
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await authAPI.login(email, password);
      const { user, token } = response.data;

      console.log('✅ Données utilisateur reçues:', user); // DEBUG

      // Sauvegarder dans le localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      // Mettre à jour le state
      setCurrentUser(user);
      setIsAuthenticated(true);

      return { success: true, user };
    } catch (error) {
      console.error('❌ Erreur connexion:', error);
      const errorMessage = error.response?.data?.error || 'Erreur de connexion';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.register(userData);
      const { user, token } = response.data;

      // Sauvegarder dans le localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      // Mettre à jour le state
      setCurrentUser(user);
      setIsAuthenticated(true);

      return { success: true, user };
    } catch (error) {
      console.error('Erreur inscription:', error);
      const errorMessage = error.response?.data?.error || "Erreur lors de l'inscription";
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    // Nettoyer le localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Nettoyer les states
    setCurrentUser(null);
    setIsAuthenticated(false);
    
    // Rediriger vers la page d'accueil
    window.location.href = '/';
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await authAPI.updateProfile(profileData);
      const updatedUser = response.data.user;
      
      // Mettre à jour le state et le localStorage
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error('Erreur mise à jour profil:', error);
      const errorMessage = error.response?.data?.error || 'Erreur lors de la mise à jour';
      return { success: false, error: errorMessage };
    }
  };

  // Fonction pour vérifier les permissions
  const hasRole = (roles) => {
    if (!currentUser || !Array.isArray(roles)) return false;
    return roles.includes(currentUser.role);
  };

  const value = {
    // States
    user: currentUser,
    isAuthenticated,
    loading,
    
    // Actions
    login,
    register,
    logout,
    updateProfile,
    checkAuth,
    hasRole,
    
    // Helpers (pour faciliter l'accès aux données)
    isAdmin: currentUser?.role === 'ADMIN' || currentUser?.role === 'SUPER_ADMIN',
    isSuperAdmin: currentUser?.role === 'SUPER_ADMIN',
    isMember: currentUser?.role === 'MEMBER'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};