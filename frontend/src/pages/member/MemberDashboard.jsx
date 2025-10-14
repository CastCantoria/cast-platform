import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { membersService, deleteMember } from '../../services/membersService';
import './MemberDashboard.css';

const MemberDashboard = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError('');
      
      const result = await membersService.getAllMembers();
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      setMembers(result.members);
      console.log('✅ Membres chargés:', result.members.length);
    } catch (err) {
      console.error('❌ Erreur chargement membres:', err);
      setError('Erreur lors du chargement des membres: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMember = async (memberId, memberName) => {
    if (!window.confirm(`Êtes-vous sûr de vouloir supprimer le membre "${memberName}" ? Cette action est irréversible.`)) {
      return;
    }

    try {
      setDeleteLoading(memberId);
      setError('');
      
      const result = await deleteMember(memberId);
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      // Mettre à jour la liste localement
      setMembers(prev => prev.filter(member => member.id !== memberId));
      
      // Afficher un message de succès
      setError(`✅ Membre "${memberName}" supprimé avec succès`);
      setTimeout(() => setError(''), 5000);
      
    } catch (err) {
      console.error('❌ Erreur suppression membre:', err);
      setError(`❌ Erreur lors de la suppression: ${err.message}`);
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleSearch = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (term.length < 2) {
      // Si le terme est trop court, recharger tous les membres
      fetchMembers();
      return;
    }
    
    try {
      setLoading(true);
      const result = await membersService.searchMembers(term);
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      setMembers(result.members);
    } catch (err) {
      console.error('❌ Erreur recherche:', err);
      setError('Erreur lors de la recherche');
      // En cas d'erreur, filtrer localement
      const filtered = members.filter(member =>
        member.name?.toLowerCase().includes(term.toLowerCase()) ||
        member.email?.toLowerCase().includes(term.toLowerCase()) ||
        member.role?.toLowerCase().includes(term.toLowerCase()) ||
        member.voice?.toLowerCase().includes(term.toLowerCase())
      );
      setMembers(filtered);
    } finally {
      setLoading(false);
    }
  };

  // Filtrer les membres localement (alternative)
  const filteredMembers = members.filter(member =>
    member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.voice?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Non spécifié';
    
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      return new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).format(date);
    } catch (error) {
      return 'Date invalide';
    }
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleDisplayName = (role) => {
    const roleMap = {
      'admin': 'Administrateur',
      'moderator': 'Modérateur',
      'member': 'Membre',
      'choriste': 'Choriste',
      'directeur': 'Directeur',
      'chef_de_choeur': 'Chef de Chœur',
      'accompagnateur': 'Accompagnateur',
      'secretaire': 'Secrétaire',
      'tresorier': 'Trésorier'
    };
    return roleMap[role] || role;
  };

  if (loading && members.length === 0) {
    return (
      <div className="member-dashboard">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Chargement des membres...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="member-dashboard">
      <div className="dashboard-header">
        <h1>Gestion des Membres</h1>
        <p>Gérez les membres de la chorale C.A.S.T. Cantoria</p>
      </div>

      {/* Messages d'erreur/succès */}
      {error && (
        <div className={`message ${error.includes('✅') ? 'success' : 'error'}`}>
          {error}
        </div>
      )}

      {/* Statistiques */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Membres</h3>
          <p className="stat-number">{members.length}</p>
        </div>
        <div className="stat-card">
          <h3>Choristes Actifs</h3>
          <p className="stat-number">
            {members.filter(m => m.status === 'active' || !m.status).length}
          </p>
        </div>
        <div className="stat-card">
          <h3>Administrateurs</h3>
          <p className="stat-number">
            {members.filter(m => m.role === 'admin').length}
          </p>
        </div>
        <div className="stat-card">
          <h3>En Attente</h3>
          <p className="stat-number">
            {members.filter(m => m.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* Barre d'actions et recherche */}
      <div className="dashboard-actions">
        <Link to="/members/add" className="btn btn-primary">
          ➕ Ajouter un membre
        </Link>
        
        <div className="search-box">
          <input
            type="text"
            placeholder="Rechercher un membre..."
            value={searchTerm}
            onChange={handleSearch}
            className={`search-input ${searchTerm ? 'search-active' : ''}`}
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      {/* Liste des membres */}
      <div className="members-section">
        <h2>Liste des Membres {searchTerm && `(${filteredMembers.length} résultat(s))`}</h2>
        
        {filteredMembers.length > 0 ? (
          <div className="members-table-container">
            <table className="members-table">
              <thead>
                <tr>
                  <th>Membre</th>
                  <th>Contact</th>
                  <th>Rôle</th>
                  <th>Voix</th>
                  <th>Statut</th>
                  <th>Date d'ajout</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr 
                    key={member.id} 
                    className={deleteLoading === member.id ? 'deleting' : ''}
                  >
                    <td>
                      <div className="member-info">
                        {member.photoURL ? (
                          <img 
                            src={member.photoURL} 
                            alt={member.name}
                            className="member-avatar"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        ) : null}
                        <div 
                          className="member-avatar"
                          style={{ 
                            display: 'flex',
                            backgroundColor: '#2E8B57',
                            color: 'white',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold'
                          }}
                        >
                          {getInitials(member.name)}
                        </div>
                        <div>
                          <div className="member-name">
                            {member.name || 'Nom non renseigné'}
                          </div>
                          {member.instrument && (
                            <div className="voice-type">
                              🎵 {member.instrument}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="contact-info">
                        <div>{member.email || 'Non renseigné'}</div>
                        {member.phone && (
                          <div className="phone">📞 {member.phone}</div>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`role-badge ${member.role}`}>
                        {getRoleDisplayName(member.role)}
                      </span>
                    </td>
                    <td>
                      {member.voice ? (
                        <span className="voice-type">
                          {member.voice}
                        </span>
                      ) : (
                        <span style={{ color: '#6c757d', fontStyle: 'italic' }}>
                          Non spécifié
                        </span>
                      )}
                    </td>
                    <td>
                      <span className={`status-badge ${member.status || 'active'}`}>
                        {member.status === 'active' ? 'Actif' : 
                         member.status === 'inactive' ? 'Inactif' : 
                         member.status === 'pending' ? 'En attente' : 'Actif'}
                      </span>
                    </td>
                    <td>{formatDate(member.createdAt)}</td>
                    <td>
                      <div className="action-buttons">
                        <Link 
                          to={`/members/edit/${member.id}`}
                          className="btn-action btn-edit"
                          title="Modifier"
                        >
                          ✏️
                        </Link>
                        <Link 
                          to={`/members/${member.id}`}
                          className="btn-action btn-view"
                          title="Voir le profil"
                        >
                          👁️
                        </Link>
                        <button
                          onClick={() => handleDeleteMember(member.id, member.name || 'ce membre')}
                          disabled={deleteLoading === member.id}
                          className="btn-action btn-delete"
                          title="Supprimer"
                        >
                          {deleteLoading === member.id ? '⏳' : '🗑️'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-members">
            <p>
              {searchTerm 
                ? 'Aucun membre trouvé avec ces critères de recherche' 
                : 'Aucun membre enregistré pour le moment'
              }
            </p>
            {searchTerm && (
              <button 
                onClick={() => {
                  setSearchTerm('');
                  fetchMembers();
                }}
                className="btn btn-outline"
              >
                🔄 Afficher tous les membres
              </button>
            )}
            {!searchTerm && (
              <Link to="/members/add" className="btn btn-primary">
                ➕ Ajouter le premier membre
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Instructions et informations */}
      <div className="dashboard-info">
        <h3>📋 Guide d'utilisation</h3>
        <ul>
          <li><strong>Recherche</strong> : Tapez un nom, email, rôle ou type de voix pour filtrer la liste</li>
          <li><strong>Modification</strong> : Cliquez sur <span className="btn-action btn-edit" style={{ display: 'inline-flex', margin: '0 4px' }}>✏️</span> pour modifier un membre</li>
          <li><strong>Visualisation</strong> : Cliquez sur <span className="btn-action btn-view" style={{ display: 'inline-flex', margin: '0 4px' }}>👁️</span> pour voir le profil détaillé</li>
          <li><strong>Suppression</strong> : Cliquez sur <span className="btn-action btn-delete" style={{ display: 'inline-flex', margin: '0 4px' }}>🗑️</span> pour supprimer un membre (action irréversible)</li>
          <li><strong>Statuts</strong> : 
            <span className="status-badge active" style={{ margin: '0 4px' }}>Actif</span> - 
            <span className="status-badge inactive" style={{ margin: '0 4px' }}>Inactif</span> - 
            <span className="status-badge pending" style={{ margin: '0 4px' }}>En attente</span>
          </li>
        </ul>
      </div>

      {/* Pied de page avec statistiques avancées */}
      {members.length > 0 && (
        <div className="dashboard-info">
          <h3>📊 Statistiques avancées</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <strong>Répartition par rôle :</strong>
              <ul style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                {Object.entries(
                  members.reduce((acc, member) => {
                    const role = member.role || 'member';
                    acc[role] = (acc[role] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([role, count]) => (
                  <li key={role}>
                    {getRoleDisplayName(role)}: {count}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Répartition par voix :</strong>
              <ul style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                {Object.entries(
                  members.reduce((acc, member) => {
                    const voice = member.voice || 'Non spécifié';
                    acc[voice] = (acc[voice] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([voice, count]) => (
                  <li key={voice}>
                    {voice}: {count}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberDashboard;