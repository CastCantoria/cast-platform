import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './AdminHeader.css';

const AdminHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="admin-header">
      <div className="admin-header-container">
        {/* Logo et titre */}
        <div className="admin-brand">
          <Link to="/admin" className="brand-link">
            <span className="brand-icon">⚙️</span>
            <span className="brand-text">
              Cast Cantoria <span className="admin-badge">Admin</span>
            </span>
          </Link>
        </div>

        {/* Navigation admin */}
        <nav className="admin-nav">
          <Link to="/admin/dashboard" className="nav-link">
            📊 Tableau de bord
          </Link>
          <Link to="/admin/users" className="nav-link">
            👥 Utilisateurs
          </Link>
          <Link to="/admin/events" className="nav-link">
            📅 Événements
          </Link>
          <Link to="/admin/media" className="nav-link">
            🖼️ Médias
          </Link>
          {user?.role === 'SUPER_ADMIN' && (
            <Link to="/admin/settings" className="nav-link">
              ⚙️ Paramètres
            </Link>
          )}
        </nav>

        {/* Menu utilisateur */}
        <div className="admin-user-menu">
          <div className="user-info">
            <span className="user-name">{user?.member?.firstName || user?.name}</span>
            <span className={`user-role role-${user?.role?.toLowerCase()}`}>
              {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Admin'}
            </span>
          </div>
          
          <div className="user-actions">
            <Link to="/dashboard" className="action-link" title="Voir le site">
              👁️
            </Link>
            <button onClick={handleLogout} className="logout-btn" title="Déconnexion">
              🚪
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;