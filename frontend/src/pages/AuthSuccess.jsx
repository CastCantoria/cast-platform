import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Auth.css'; // Utilisez le même CSS que pour l'authentification

const AuthSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const userData = searchParams.get('user');

    if (token && userData) {
      try {
        const user = JSON.parse(decodeURIComponent(userData));
        console.log('✅ Utilisateur authentifié via Google:', user);
        login(user, token);
        
        // Redirection après un court délai pour une meilleure UX
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } catch (error) {
        console.error('❌ Erreur lors de l\'authentification Google:', error);
        navigate('/login?error=auth_failed');
      }
    } else {
      console.warn('⚠️ Données d\'authentification manquantes');
      navigate('/login');
    }
  }, [searchParams, navigate, login]);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>🎉 Connexion réussie !</h2>
          <p>Redirection vers votre espace membre...</p>
        </div>
        <div className="auth-success-animation">
          <div className="loading-spinner"></div>
          <p>Authentification Google réussie</p>
        </div>
      </div>
    </div>
  );
};

export default AuthSuccess;