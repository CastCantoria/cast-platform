import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  loginWithGoogle, 
  resetPassword as resetPasswordAPI,  // ← Renommé pour éviter le conflit
  getCurrentUser 
} from '../services/api';
import { usersAPI } from '../services/api';

// Création du contexte
const AuthContext = createContext();

// Hook personnalisé pour utiliser le contexte
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Provider
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [permissions, setPermissions] = useState({
    isAuthenticated: false,
    isAdmin: false,
    isModerator: false,
    role: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Créer ou récupérer le profil utilisateur
  const syncUserProfile = async (user) => {
    try {
      if (!user) {
        setUserProfile(null);
        setPermissions({
          isAuthenticated: false,
          isAdmin: false,
          isModerator: false,
          role: null
        });
        return;
      }

      // Vérifier si le profil existe
      const profileResult = await usersAPI.getUserProfile(user.uid);
      
      if (profileResult.error || !profileResult.user) {
        // Créer un nouveau profil
        const createResult = await usersAPI.createUserProfile({
          uid: user.uid,  // ← Ajouté pour assurer la cohérence
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL
        });
        
        if (createResult.user) {
          setUserProfile(createResult.user);
          setPermissions({
            isAuthenticated: true,
            isAdmin: createResult.user.role === 'Admin',  // ← Majuscule cohérente
            isModerator: ['Admin', 'Moderator'].includes(createResult.user.role),  // ← Majuscule cohérente
            role: createResult.user.role
          });
          console.log('✅ Profil utilisateur synchronisé:', createResult.user);
        }
      } else {
        // Profil existant
        setUserProfile(profileResult.user);
        setPermissions({
          isAuthenticated: true,
          isAdmin: profileResult.user.role === 'Admin',  // ← Majuscule cohérente
          isModerator: ['Admin', 'Moderator'].includes(profileResult.user.role),  // ← Majuscule cohérente
          role: profileResult.user.role
        });
        console.log('✅ Profil utilisateur chargé:', profileResult.user);
      }
    } catch (error) {
      console.error('❌ Erreur synchronisation profil:', error);
    }
  };

  // Vérifier l'état d'authentification au chargement
  useEffect(() => {
    const checkAuthState = async () => {
      try {
        setLoading(true);
        const user = await getCurrentUser();
        
        if (user) {
          const userData = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            emailVerified: user.emailVerified
          };
          setCurrentUser(userData);
          
          // Synchroniser le profil
          await syncUserProfile(user);
          
          console.log('👤 Utilisateur connecté:', userData);
        } else {
          setCurrentUser(null);
          setUserProfile(null);
          setPermissions({
            isAuthenticated: false,
            isAdmin: false,
            isModerator: false,
            role: null
          });
          console.log('👤 Aucun utilisateur connecté');
        }
      } catch (error) {
        console.error('❌ Erreur vérification auth:', error);
        setError('Erreur de vérification de connexion');
        setCurrentUser(null);
        setUserProfile(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuthState();
  }, []);

  // Inscription
  const signup = async (email, password, userData = {}) => {
    try {
      setError('');
      setLoading(true);
      
      const result = await registerUser(email, password, userData);
      
      if (result.error) {
        setError(result.error);
        return { success: false, error: result.error };
      }
      
      if (result.user) {
        const formattedUser = {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName || userData.displayName,
          photoURL: result.user.photoURL,
          emailVerified: result.user.emailVerified
        };
        
        setCurrentUser(formattedUser);
        await syncUserProfile(result.user);
        return { success: true, user: formattedUser };
      }
      
    } catch (error) {
      const errorMsg = error.message || 'Erreur lors de l\'inscription';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Connexion
  const login = async (email, password) => {
    try {
      setError('');
      setLoading(true);
      
      const result = await loginUser(email, password);
      
      if (result.error) {
        setError(result.error);
        throw new Error(result.error);
      }
      
      if (result.user) {
        const formattedUser = {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName,
          photoURL: result.user.photoURL,
          emailVerified: result.user.emailVerified
        };
        
        setCurrentUser(formattedUser);
        await syncUserProfile(result.user);
        return formattedUser;
      }
      
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Connexion Google
  const googleSignIn = async () => {
    try {
      setError('');
      setLoading(true);
      
      const result = await loginWithGoogle();
      
      if (result.error) {
        setError(result.error);
        throw new Error(result.error);
      }
      
      if (result.user) {
        const formattedUser = {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName,
          photoURL: result.user.photoURL,
          emailVerified: result.user.emailVerified
        };
        
        setCurrentUser(formattedUser);
        await syncUserProfile(result.user);
        return formattedUser;
      }
      
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Déconnexion
  const logout = async () => {
    try {
      setError('');
      setLoading(true);
      
      const result = await logoutUser();
      
      if (result.error) {
        setError(result.error);
        return { success: false, error: result.error };
      }
      
      setCurrentUser(null);
      setUserProfile(null);
      setPermissions({
        isAuthenticated: false,
        isAdmin: false,
        isModerator: false,
        role: null
      });
      
      console.log('👤 Utilisateur déconnecté');
      return { success: true };
      
    } catch (error) {
      const errorMsg = error.message || 'Erreur lors de la déconnexion';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Réinitialisation mot de passe (corrigé)
  const resetPassword = async (email) => {
    try {
      setError('');
      setLoading(true);
      
      const result = await resetPasswordAPI(email);  // ← Utilise la fonction renommée
      
      if (result.error) {
        setError(result.error);
        return { success: false, error: result.error };
      }
      
      return { success: true };
      
    } catch (error) {
      const errorMsg = error.message || 'Erreur lors de la réinitialisation';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Mettre à jour le profil utilisateur
  const updateProfile = async (profileData) => {
    try {
      setError('');
      setLoading(true);
      
      const result = await usersAPI.updateUserProfile(profileData);
      
      if (result.error) {
        setError(result.error);
        return { success: false, error: result.error };
      }
      
      // Recharger le profil
      await syncUserProfile(currentUser);
      
      return { success: true };
      
    } catch (error) {
      const errorMsg = error.message || 'Erreur lors de la mise à jour du profil';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Rafraîchir les données utilisateur
  const refreshUserData = async () => {
    if (currentUser) {
      await syncUserProfile(currentUser);
    }
  };

  // Effacer les erreurs
  const clearError = () => {
    setError('');
  };

  // Valeur du contexte
  const value = {
    // États
    currentUser,
    userProfile,
    permissions,
    loading,
    error,
    
    // Méthodes d'authentification
    login,
    signup,
    logout,
    googleSignIn,
    resetPassword,
    clearError,
    
    // Permissions
    isAuthenticated: permissions.isAuthenticated,
    isAdmin: permissions.isAdmin,
    isModerator: permissions.isModerator,
    userRole: permissions.role,
    
    // Méthodes de profil
    updateProfile,
    refreshUserData
  };

  return (
    <AuthContext.Provider value={value}>
      {children}  {/* ← Retiré !loading pour afficher même pendant le chargement */}
    </AuthContext.Provider>
  );
};

export default AuthContext;