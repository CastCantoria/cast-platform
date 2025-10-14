import React, { useState, useEffect } from 'react';
import { usersAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import './UserManagement.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(null);
  
  const { isAdmin } = useAuth();

  useEffect(() => {
    if (isAdmin) {
      loadUsers();
    }
  }, [isAdmin]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError('');
      
      const result = await usersAPI.getAllUsers();
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      setUsers(result.users);
    } catch (err) {
      console.error('Erreur chargement utilisateurs:', err);
      setError('Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async (userId, newRole) => {
    try {
      setUpdating(userId);
      setError('');
      
      const result = await usersAPI.updateUserRole(userId, newRole);
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      // Mettre à jour la liste localement
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
      
      setError(`✅ Rôle de l'utilisateur mis à jour avec succès`);
      setTimeout(() => setError(''), 3000);
      
    } catch (err) {
      console.error('Erreur mise à jour rôle:', err);
      setError(`❌ Erreur: ${err.message}`);
    } finally {
      setUpdating(null);
    }
  };

  const getRoleDisplayName = (role) => {
    const roleMap = {
      'member': 'Membre',
      'moderator': 'Modérateur', 
      'admin': 'Administrateur'
    };
    return roleMap[role] || role;
  };

  const getRoleBadgeClass = (role) => {
    const classMap = {
      'member': 'role-badge-member',
      'moderator': 'role-badge-moderator',
      'admin': 'role-badge-admin'
    };
    return classMap[role] || 'role-badge-member';
  };

  if (loading) {
    return (
      <div className="user-management">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Chargement des utilisateurs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-management">
      <div className="admin-header">
        <h1>Gestion des Utilisateurs</h1>
        <p>Gérez les rôles et permissions des utilisateurs de l'application</p>
      </div>

      {error && (
        <div className={`admin-message ${error.includes('✅') ? 'success' : 'error'}`}>
          {error}
        </div>
      )}

      <div className="users-stats">
        <div className="stat-card">
          <h3>Total Utilisateurs</h3>
          <p className="stat-number">{users.length}</p>
        </div>
        <div className="stat-card">
          <h3>Administrateurs</h3>
          <p className="stat-number">
            {users.filter(u => u.role === 'admin').length}
          </p>
        </div>
        <div className="stat-card">
          <h3>Modérateurs</h3>
          <p className="stat-number">
            {users.filter(u => u.role === 'moderator').length}
          </p>
        </div>
        <div className="stat-card">
          <h3>Membres</h3>
          <p className="stat-number">
            {users.filter(u => u.role === 'member').length}
          </p>
        </div>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Email</th>
              <th>Rôle Actuel</th>
              <th>Date d'inscription</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-info">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName} className="user-avatar" />
                    ) : (
                      <div className="user-avatar-default">
                        {user.displayName?.charAt(0) || user.email?.charAt(0)}
                      </div>
                    )}
                    <div>
                      <div className="user-name">{user.displayName || 'Non renseigné'}</div>
                      <div className="user-id">ID: {user.id}</div>
                    </div>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge ${getRoleBadgeClass(user.role)}`}>
                    {getRoleDisplayName(user.role)}
                  </span>
                </td>
                <td>
                  {user.createdAt?.toDate ? 
                    new Date(user.createdAt.toDate()).toLocaleDateString('fr-FR') : 
                    'Non disponible'
                  }
                </td>
                <td>
                  <div className="role-actions">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleUpdate(user.id, e.target.value)}
                      disabled={updating === user.id}
                      className="role-select"
                    >
                      <option value="member">Membre</option>
                      <option value="moderator">Modérateur</option>
                      <option value="admin">Administrateur</option>
                    </select>
                    {updating === user.id && (
                      <span className="updating-indicator">⏳</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="no-users">
          <p>Aucun utilisateur trouvé</p>
        </div>
      )}

      <div className="admin-info">
        <h3>📋 Guide des rôles</h3>
        <div className="roles-guide">
          <div className="role-info">
            <span className="role-badge role-badge-member">Membre</span>
            <p>Accès basique à l'application, consultation des contenus</p>
          </div>
          <div className="role-info">
            <span className="role-badge role-badge-moderator">Modérateur</span>
            <p>Gestion des membres, événements, articles et médias</p>
          </div>
          <div className="role-info">
            <span className="role-badge role-badge-admin">Administrateur</span>
            <p>Accès complet, gestion des utilisateurs et configuration</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;