import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { membersAPI } from '../../services/api'; // CHANGEMENT ICI
import { useAuth } from '../../contexts/AuthContext';
import './MemberForm.css';

const MemberForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  
  const { isModerator } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'choriste',
    voice: '',
    instrument: '',
    status: 'active',
    bio: '',
    joinDate: '',
    photoURL: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Vérifier les permissions
    if (!isModerator) {
      setError('Permissions insuffisantes. Rôle modérateur requis.');
      return;
    }

    if (isEdit) {
      loadMemberData();
    }
  }, [id, isEdit, isModerator]);

  const loadMemberData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // CHANGEMENT ICI : membersAPI au lieu de membersService
      const result = await membersAPI.getMemberById(id);
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      if (result.member) {
        // Formater les données pour le formulaire
        const memberData = { ...result.member };
        
        // Convertir les dates Timestamp en string pour les inputs
        if (memberData.joinDate && memberData.joinDate.toDate) {
          memberData.joinDate = memberData.joinDate.toDate().toISOString().split('T')[0];
        }
        
        setFormData(memberData);
      }
    } catch (err) {
      console.error('Erreur chargement membre:', err);
      setError('Erreur lors du chargement du membre: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer les messages d'erreur/succès quand l'utilisateur tape
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isModerator) {
      setError('Permissions insuffisantes. Rôle modérateur requis.');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    try {
      // Préparer les données pour l'envoi
      const submitData = { ...formData };
      
      // Convertir la date de join en Timestamp si elle existe
      if (submitData.joinDate) {
        submitData.joinDate = new Date(submitData.joinDate);
      }
      
      let result;
      
      // CHANGEMENTS ICI : membersAPI au lieu de membersService
      if (isEdit) {
        result = await membersAPI.updateMember(id, submitData);
      } else {
        result = await membersAPI.createMember(submitData);
      }
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      setSuccess(isEdit ? 'Membre mis à jour avec succès!' : 'Membre créé avec succès!');
      
      setTimeout(() => {
        navigate('/members');
      }, 2000);
      
    } catch (err) {
      console.error('Erreur sauvegarde membre:', err);
      setError('Erreur: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/members');
  };

  const roles = [
    { value: 'choriste', label: 'Choriste' },
    { value: 'chef_de_choeur', label: 'Chef de Chœur' },
    { value: 'accompagnateur', label: 'Accompagnateur' },
    { value: 'secretaire', label: 'Secrétaire' },
    { value: 'tresorier', label: 'Trésorier' },
    { value: 'admin', label: 'Administrateur' }
  ];

  const voices = [
    { value: '', label: 'Non spécifié' },
    { value: 'Soprano', label: 'Soprano' },
    { value: 'Alto', label: 'Alto' },
    { value: 'Ténor', label: 'Ténor' },
    { value: 'Baryton', label: 'Baryton' },
    { value: 'Basse', label: 'Basse' }
  ];

  const statuses = [
    { value: 'active', label: 'Actif' },
    { value: 'inactive', label: 'Inactif' },
    { value: 'pending', label: 'En attente' }
  ];

  if (!isModerator) {
    return (
      <div className="member-form-container">
        <div className="permission-denied">
          <h2>Accès refusé</h2>
          <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
          <p>Rôle modérateur requis.</p>
          <button onClick={() => navigate('/members')} className="btn btn-primary">
            Retour à la liste des membres
          </button>
        </div>
      </div>
    );
  }

  if (loading && isEdit) {
    return (
      <div className="member-form-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Chargement des données du membre...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="member-form-container">
      <div className="form-header">
        <h1>{isEdit ? 'Modifier le membre' : 'Ajouter un nouveau membre'}</h1>
        <p>
          {isEdit 
            ? 'Modifiez les informations du membre de la chorale' 
            : 'Ajoutez un nouveau membre à la chorale C.A.S.T. Cantoria'
          }
        </p>
      </div>

      {error && (
        <div className="message error">
          {error}
        </div>
      )}

      {success && (
        <div className="message success">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="member-form">
        <div className="form-section">
          <h2>Informations personnelles</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Nom complet *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Prénom Nom"
                disabled={saving}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="email@exemple.fr"
                disabled={saving}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Téléphone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="01 23 45 67 89"
                disabled={saving}
              />
            </div>

            <div className="form-group">
              <label htmlFor="joinDate">Date d'arrivée</label>
              <input
                type="date"
                id="joinDate"
                name="joinDate"
                value={formData.joinDate}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Rôle dans la chorale</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="role">Rôle *</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                disabled={saving}
              >
                {roles.map(role => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Statut *</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                disabled={saving}
              >
                {statuses.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Compétences musicales</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="voice">Type de voix</label>
              <select
                id="voice"
                name="voice"
                value={formData.voice}
                onChange={handleChange}
                disabled={saving}
              >
                {voices.map(voice => (
                  <option key={voice.value} value={voice.value}>
                    {voice.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="instrument">Instrument</label>
              <input
                type="text"
                id="instrument"
                name="instrument"
                value={formData.instrument}
                onChange={handleChange}
                placeholder="Piano, Violon, Flûte, etc."
                disabled={saving}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Informations supplémentaires</h2>
          
          <div className="form-group">
            <label htmlFor="photoURL">URL de la photo</label>
            <input
              type="url"
              id="photoURL"
              name="photoURL"
              value={formData.photoURL}
              onChange={handleChange}
              placeholder="https://exemple.com/photo.jpg"
              disabled={saving}
            />
            <small className="help-text">
              Lien vers une photo du membre (optionnel)
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="bio">Biographie / Notes</label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Informations supplémentaires sur le membre, expérience musicale, motivations..."
              rows="4"
              disabled={saving}
            />
            <small className="help-text">
              Ces informations seront visibles par les autres membres de la chorale
            </small>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={handleCancel}
            disabled={saving}
            className="btn btn-outline"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary"
          >
            {saving ? 'Enregistrement...' : (isEdit ? 'Mettre à jour' : 'Créer le membre')}
          </button>
        </div>
      </form>

      <div className="form-help">
        <h3>💡 Conseils</h3>
        <ul>
          <li>Les champs marqués d'un * sont obligatoires</li>
          <li>La date d'arrivée peut être utilisée pour calculer l'ancienneté</li>
          <li>Le statut "En attente" est utile pour les nouveaux membres en période d'essai</li>
          <li>La biographie aide à mieux connaître les membres et leurs compétences</li>
        </ul>
      </div>
    </div>
  );
};

export default MemberForm;