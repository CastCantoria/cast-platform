import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getAllMembers, deleteMember } from '../../services/api';
import './MemberDashboard.css';

const MemberDashboard = () => {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [editingMember, setEditingMember] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  // Charger les membres
  useEffect(() => {
    loadMembers();
  }, []);

  // Filtrer les membres
  useEffect(() => {
    filterMembers();
  }, [members, searchTerm, selectedRole]);

  const loadMembers = async () => {
    try {
      setLoading(true);
      const membersData = await getAllMembers();
      setMembers(membersData);
    } catch (error) {
      console.error('Erreur chargement membres:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMembers = () => {
    let filtered = members.filter(member => 
      member.isActive !== false
    );

    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(member =>
        member.firstName.toLowerCase().includes(term) ||
        member.lastName.toLowerCase().includes(term) ||
        member.email?.toLowerCase().includes(term) ||
        member.choraleRole?.toLowerCase().includes(term)
      );
    }

    // Filtre par rôle
    if (selectedRole !== 'all') {
      filtered = filtered.filter(member =>
        member.choraleRole === selectedRole
      );
    }

    setFilteredMembers(filtered);
  };

  const handleEdit = (member) => {
    setEditingMember(member);
  };

  const handleSaveEdit = async (updatedMember) => {
    try {
      // Ici vous appelleriez votre API pour mettre à jour le membre
      console.log('Membre mis à jour:', updatedMember);
      setEditingMember(null);
      await loadMembers(); // Recharger la liste
    } catch (error) {
      console.error('Erreur mise à jour membre:', error);
    }
  };

  const handleDeleteClick = (member) => {
    setMemberToDelete(member);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteMember(memberToDelete.id);
      setShowDeleteModal(false);
      setMemberToDelete(null);
      await loadMembers(); // Recharger la liste
    } catch (error) {
      console.error('Erreur suppression membre:', error);
    }
  };

  const exportToCSV = () => {
    const headers = ['Prénom', 'Nom', 'Email', 'Rôle Chorale', 'Type de Voix', 'Date d\'adhésion'];
    const csvData = filteredMembers.map(member => [
      member.firstName,
      member.lastName,
      member.user?.email || '',
      member.choraleRole || '',
      member.voiceType || '',
      new Date(member.joinDate).toLocaleDateString('fr-FR')
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `membres-cast-cantoria-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getRoleStats = () => {
    const stats = {};
    filteredMembers.forEach(member => {
      const role = member.choraleRole || 'Non spécifié';
      stats[role] = (stats[role] || 0) + 1;
    });
    return stats;
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Chargement des membres...</p>
      </div>
    );
  }

  return (
    <div className="member-dashboard">
      <div className="dashboard-header">
        <h1>📊 Tableau de Bord Membres</h1>
        <p>Gestion des membres actifs de C.A.S.T. Cantoria</p>
      </div>

      {/* Statistiques */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{filteredMembers.length}</h3>
            <p>Membres actifs</p>
          </div>
        </div>
        {Object.entries(getRoleStats()).map(([role, count]) => (
          <div key={role} className="stat-card">
            <div className="stat-icon">🎵</div>
            <div className="stat-info">
              <h3>{count}</h3>
              <p>{role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Barre d'outils */}
      <div className="dashboard-toolbar">
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Rechercher un membre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="role-filter"
          >
            <option value="all">Tous les rôles</option>
            <option value="CHORISTE">Choriste</option>
            <option value="DIRECTEUR">Directeur</option>
            <option value="CHEF_DE_CHOEUR">Chef de chœur</option>
            <option value="ACCOMPAGNATEUR">Accompagnateur</option>
            <option value="SECRETAIRE">Secrétaire</option>
            <option value="TRESORIER">Trésorier</option>
          </select>
        </div>

        <button onClick={exportToCSV} className="export-btn">
          📥 Exporter CSV
        </button>
      </div>

      {/* Tableau des membres */}
      <div className="members-table-container">
        <table className="members-table">
          <thead>
            <tr>
              <th>Membre</th>
              <th>Contact</th>
              <th>Rôle</th>
              <th>Voix</th>
              <th>Date d'adhésion</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  Aucun membre trouvé
                </td>
              </tr>
            ) : (
              filteredMembers.map((member) => (
                <tr key={member.id}>
                  <td>
                    <div className="member-info">
                      <div className="member-avatar">
                        {member.firstName?.charAt(0)}{member.lastName?.charAt(0)}
                      </div>
                      <div className="member-name">
                        <strong>{member.firstName} {member.lastName}</strong>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="contact-info">
                      <div>{member.user?.email}</div>
                      {member.phone && (
                        <div className="phone">{member.phone}</div>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className={`role-badge role-${member.choraleRole?.toLowerCase()}`}>
                      {member.choraleRole || 'Non spécifié'}
                    </span>
                  </td>
                  <td>
                    {member.voiceType && (
                      <span className="voice-type">{member.voiceType}</span>
                    )}
                  </td>
                  <td>
                    {new Date(member.joinDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(member)}
                        className="btn-edit"
                        title="Modifier"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDeleteClick(member)}
                        className="btn-delete"
                        title="Supprimer"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal d'édition */}
      {editingMember && (
        <EditMemberModal
          member={editingMember}
          onSave={handleSaveEdit}
          onCancel={() => setEditingMember(null)}
        />
      )}

      {/* Modal de confirmation de suppression */}
      {showDeleteModal && (
        <DeleteConfirmationModal
          member={memberToDelete}
          onConfirm={confirmDelete}
          onCancel={() => {
            setShowDeleteModal(false);
            setMemberToDelete(null);
          }}
        />
      )}
    </div>
  );
};

// Modal d'édition
const EditMemberModal = ({ member, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: member.firstName || '',
    lastName: member.lastName || '',
    phone: member.phone || '',
    choraleRole: member.choraleRole || 'CHORISTE',
    voiceType: member.voiceType || 'SOPRANO'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...member, ...formData });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>✏️ Modifier le membre</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Prénom</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Nom</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Téléphone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Rôle dans la chorale</label>
              <select
                value={formData.choraleRole}
                onChange={(e) => setFormData({ ...formData, choraleRole: e.target.value })}
              >
                <option value="CHORISTE">Choriste</option>
                <option value="DIRECTEUR">Directeur</option>
                <option value="CHEF_DE_CHOEUR">Chef de chœur</option>
                <option value="ACCOMPAGNATEUR">Accompagnateur</option>
                <option value="SECRETAIRE">Secrétaire</option>
                <option value="TRESORIER">Trésorier</option>
              </select>
            </div>
            <div className="form-group">
              <label>Type de voix</label>
              <select
                value={formData.voiceType}
                onChange={(e) => setFormData({ ...formData, voiceType: e.target.value })}
              >
                <option value="SOPRANO">Soprano</option>
                <option value="ALTO">Alto</option>
                <option value="TENOR">Ténor</option>
                <option value="BASS">Basse</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onCancel} className="btn-cancel">
              Annuler
            </button>
            <button type="submit" className="btn-save">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Modal de confirmation de suppression
const DeleteConfirmationModal = ({ member, onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content delete-modal">
        <h2>🗑️ Confirmer la suppression</h2>
        <p>
          Êtes-vous sûr de vouloir supprimer le membre{' '}
          <strong>{member.firstName} {member.lastName}</strong> ?
        </p>
        <p className="warning-text">
          ⚠️ Cette action est irréversible.
        </p>
        <div className="modal-actions">
          <button onClick={onCancel} className="btn-cancel">
            Annuler
          </button>
          <button onClick={onConfirm} className="btn-delete-confirm">
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;