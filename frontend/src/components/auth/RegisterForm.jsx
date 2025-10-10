// frontend/src/components/auth/Register.jsx
import React, { useState } from 'react';
import './Register.css'; // Assurez-vous d'avoir ce fichier CSS

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    role: '',
    email: '',
    confirmEmail: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    favoriteVerse: '',
    testimony: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation et soumission du formulaire
    console.log('Données du formulaire:', formData);
    // Ici vous ajouterez l'appel API vers le backend
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <div className="sacred-register-form">
      <div className="prayer-banner">
        <h2>🎵 Rejoindre la Famille C.A.S.T. Cantoria</h2>
        <p>"Chantez à l'Éternel un cantique nouveau, Chantez ses louanges" - Psaume 149:1</p>
      </div>

      <form className="animated-form" onSubmit={handleSubmit}>
        {/* Section Identité */}
        <div className="form-section">
          <h3>👤 Votre Identité</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="lastName">Nom *</label>
              <input 
                type="text" 
                id="lastName"
                name="lastName" 
                value={formData.lastName}
                onChange={handleInputChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="firstName">Prénom *</label>
              <input 
                type="text" 
                id="firstName"
                name="firstName" 
                value={formData.firstName}
                onChange={handleInputChange}
                required 
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="role">Rôle dans le chœur *</label>
            <select 
              id="role"
              name="role" 
              value={formData.role}
              onChange={handleInputChange}
              required
            >
              <option value="">Choisissez votre rôle...</option>
              <option value="CHORISTE">Choriste</option>
              <option value="CHEF_PUPITRE">Chef de pupitre</option>
              <option value="TECHNICIEN">Technicien</option>
              <option value="BENEVOLE">Bénévole</option>
            </select>
          </div>
        </div>

        {/* Section Contact */}
        <div className="form-section">
          <h3>📞 Vos Coordonnées</h3>
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input 
              type="email" 
              id="email"
              name="email" 
              value={formData.email}
              onChange={handleInputChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmEmail">Confirmation Email *</label>
            <input 
              type="email" 
              id="confirmEmail"
              name="confirmEmail" 
              value={formData.confirmEmail}
              onChange={handleInputChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Téléphone</label>
            <input 
              type="tel" 
              id="phone"
              name="phone" 
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+261 ..." 
            />
          </div>
          <div className="form-group">
            <label htmlFor="address">Adresse</label>
            <textarea 
              id="address"
              name="address" 
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Antananarivo, Madagascar..."
              rows="3"
            ></textarea>
          </div>
        </div>

        {/* Section Sécurité */}
        <div className="form-section">
          <h3>🔒 Sécurité</h3>
          <div className="form-group password-group">
            <label htmlFor="password">Mot de passe *</label>
            <div className="password-input-container">
              <input 
                type={showPassword ? "text" : "password"} 
                id="password"
                name="password" 
                value={formData.password}
                onChange={handleInputChange}
                required 
              />
              <button 
                type="button" 
                className="show-password"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          <div className="form-group password-group">
            <label htmlFor="confirmPassword">Confirmation mot de passe *</label>
            <div className="password-input-container">
              <input 
                type={showConfirmPassword ? "text" : "password"} 
                id="confirmPassword"
                name="confirmPassword" 
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required 
              />
              <button 
                type="button" 
                className="show-password"
                onClick={toggleConfirmPasswordVisibility}
              >
                {showConfirmPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
        </div>

        {/* Section Spirituelle */}
        <div className="form-section">
          <h3>🙏 Inspiration Spirituelle</h3>
          <div className="form-group">
            <label htmlFor="favoriteVerse">Verset biblique préféré</label>
            <textarea 
              id="favoriteVerse"
              name="favoriteVerse" 
              value={formData.favoriteVerse}
              onChange={handleInputChange}
              placeholder="Partagez un verset qui vous inspire..."
              rows="3"
            ></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="testimony">Votre témoignage musical</label>
            <textarea 
              id="testimony"
              name="testimony" 
              value={formData.testimony}
              onChange={handleInputChange}
              placeholder="Pourquoi souhaitez-vous rejoindre le C.A.S.T. Cantoria ?"
              rows="4"
            ></textarea>
          </div>
        </div>

        <button type="submit" className="blessed-submit-button">
          🕊️ Rejoindre la Famille C.A.S.T.
        </button>
      </form>
    </div>
  );
};

export default Register;