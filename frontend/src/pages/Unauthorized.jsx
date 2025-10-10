// frontend/src/pages/Unauthorized.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="unauthorized-page">
      <div className="container">
        <div className="unauthorized-content">
          <h1>🚫 Accès Non Autorisé</h1>
          <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
          <div className="unauthorized-actions">
            <Link to="/" className="btn btn-primary">
              Retour à l'accueil
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;