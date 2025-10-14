import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './RequireAuth.css';

const RequireAuth = ({ 
  children, 
  requireAdmin = false, 
  requireModerator = false,
  fallbackPath = "/unauthorized"
}) => {
  const { 
    isAuthenticated, 
    isAdmin, 
    isModerator, 
    loading,
    userRole 
  } = useAuth();
  const location = useLocation();

  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="auth-loading-container">
        <div className="auth-loading-spinner"></div>
        <p>Vérification des permissions...</p>
      </div>
    );
  }

  // Redirection si non authentifié
  if (!isAuthenticated) {
    console.log('🔒 Accès refusé: utilisateur non authentifié');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Vérification des permissions admin
  if (requireAdmin && !isAdmin) {
    console.log('🔒 Accès refusé: permissions admin requises');
    console.log(`👤 Rôle actuel: ${userRole}`);
    return <Navigate to={fallbackPath} replace />;
  }

  // Vérification des permissions modérateur
  if (requireModerator && !isModerator) {
    console.log('🔒 Accès refusé: permissions modérateur requises');
    console.log(`👤 Rôle actuel: ${userRole}`);
    return <Navigate to={fallbackPath} replace />;
  }

  // Accès autorisé
  console.log(`✅ Accès autorisé - Rôle: ${userRole}`);
  return children;
};

export default RequireAuth;