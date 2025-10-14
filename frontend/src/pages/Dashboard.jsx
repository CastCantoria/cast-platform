import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { 
    currentUser,  // ← Changé de 'user' à 'currentUser'
    userProfile, 
    permissions,  // ← Ajouté pour les rôles
    loading 
  } = useAuth();
  
  const navigate = useNavigate();

  console.log('🔍 Dashboard - currentUser:', currentUser);
  console.log('🔍 Dashboard - userProfile:', userProfile);
  console.log('🔍 Dashboard - permissions:', permissions);
  console.log('🔍 Dashboard - loading:', loading);

  // Redirection si non connecté
  React.useEffect(() => {
    if (!loading && !currentUser) {
      console.log('🔄 Redirection vers /login');
      navigate('/login');
    }
  }, [currentUser, loading, navigate]);

  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Chargement...</div>
      </div>
    );
  }

  // Si pas d'utilisateur après chargement
  if (!currentUser) {
    return (
      <div className="dashboard">
        <div className="error">Utilisateur non connecté</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>Tableau de Bord</h1>
      
      <div className="welcome-section">
        <h2>
          Bienvenue, {userProfile?.firstName || currentUser.displayName || currentUser.email || 'Utilisateur'} !
        </h2>
        <p>Rôle: <strong>{permissions.role || 'Membre'}</strong></p>
        <p>Email: {currentUser.email}</p>
      </div>

      <div className="dashboard-grid">
        {/* Carte Profil */}
        <div className="dashboard-card">
          <h3>📋 Mon Profil</h3>
          <p>Gérez vos informations personnelles</p>
          <button 
            className="btn-primary"
            onClick={() => navigate('/dashboard/profile')}
          >
            Modifier le profil
          </button>
        </div>

        {/* Carte Administration (seulement pour les admins) */}
        {permissions.isAdmin && (  // ← Utilise permissions.isAdmin
          <div className="dashboard-card admin-card">
            <h3>⚙️ Administration</h3>
            <p>Gestion des utilisateurs et paramètres</p>
            <button 
              className="btn-admin"
              onClick={() => navigate('/admin')}
            >
              Accéder à l'admin
            </button>
          </div>
        )}

        {/* Carte Gestion des Membres (pour admins et modérateurs) */}
        {permissions.isModerator && (  // ← Utilise permissions.isModerator
          <div className="dashboard-card moderator-card">
            <h3>👥 Gestion des Membres</h3>
            <p>Ajouter et modifier les membres</p>
            <button 
              className="btn-moderator"
              onClick={() => navigate('/members')}
            >
              Gérer les membres
            </button>
          </div>
        )}

        {/* Carte Informations supplémentaires */}
        <div className="dashboard-card">
          <h3>📊 Mes Statistiques</h3>
          <p>Consultez votre activité</p>
          <button 
            className="btn-secondary"
            onClick={() => console.log('Statistiques à implémenter')}
          >
            Voir les stats
          </button>
        </div>
      </div>

      {/* Section debug (à retirer en production) */}
      {import.meta.env.DEV && (
        <div className="debug-section">
          <h4>Debug Info:</h4>
          <p>User UID: {currentUser?.uid}</p>
          <p>User Email: {currentUser?.email}</p>
          <p>Profile Role: {permissions.role}</p>
          <p>Profile First Name: {userProfile?.firstName}</p>
          <p>Is Admin: {permissions.isAdmin ? 'Oui' : 'Non'}</p>
          <p>Is Moderator: {permissions.isModerator ? 'Oui' : 'Non'}</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;