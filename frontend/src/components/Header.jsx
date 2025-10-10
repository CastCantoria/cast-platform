import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Détection de la taille d'écran
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  const goToHome = () => {
    navigate('/');
    closeMenu();
  };

  const navigateTo = (path) => {
    navigate(path);
    closeMenu();
  };

  const toggleDropdown = (dropdownName) => {
    if (activeDropdown === dropdownName) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdownName);
    }
  };

  const closeDropdowns = () => {
    setActiveDropdown(null);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  // Gestion du clic sur l'icône de connexion
  const handleLoginClick = (e) => {
    e.stopPropagation();
    if (activeDropdown === 'login') {
      setActiveDropdown(null);
    } else {
      setActiveDropdown('login');
    }
  };

  // Gestion du clic sur le dropdown utilisateur
  const handleUserClick = (e) => {
    e.stopPropagation();
    if (activeDropdown === 'user') {
      setActiveDropdown(null);
    } else {
      setActiveDropdown('user');
    }
  };

  return (
    <header className="sacred-header">
      <div className="header-container">
        <div className="header-brand" onClick={goToHome}>
          <div className="logo-container">
            <img 
              src="/images/logo-cantoria.png" 
              alt="C.A.S.T. Cantoria" 
              className="logo-image"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="logo-fallback">
              🎵
            </div>
          </div>
          <div className="brand-text">
            <h1>𝕮.𝕬.𝕾.𝕿.</h1>
            <p className="gothic-unicode">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          </div>
        </div>

        {/* Menu burger - SEULEMENT sur mobile */}
        {isMobile && (
          <button 
            className={`menu-burger-music ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Menu"
          >
            <span className="music-icon closed">🎵</span>
            <span className="music-icon open">🎶</span>
          </button>
        )}

        {/* Navigation - Visible sur desktop, conditionnelle sur mobile */}
        <nav 
          className={`sacred-navigation ${isMenuOpen ? 'active' : ''} ${isMobile ? 'mobile' : 'desktop'}`}
          onClick={closeDropdowns}
        >
          {/* Navigation principale - Cachée sur mobile dans le menu burger */}
          {!isMobile && (
            <>
              <a href="/" onClick={(e) => { e.preventDefault(); navigateTo('/'); }}>
                <span>🏠</span> Accueil
              </a>
              
              {/* DROPDOWN DÉCOUVERTE */}
              <div className="nav-dropdown">
                <button 
                  className={`dropdown-toggle ${activeDropdown === 'discover' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDropdown('discover');
                  }}
                >
                  <span>🌟</span> Découverte
                  <span className="dropdown-arrow">▼</span>
                </button>
                <div className={`dropdown-menu ${activeDropdown === 'discover' ? 'active' : ''}`}>
                  <a href="/about" onClick={(e) => { e.preventDefault(); navigateTo('/about'); }}>
                    <span>ℹ️</span> À Propos
                  </a>
                  <a href="/repertoire" onClick={(e) => { e.preventDefault(); navigateTo('/repertoire'); }}>
                    <span>📜</span> Répertoire
                  </a>
                  <a href="/gallery" onClick={(e) => { e.preventDefault(); navigateTo('/gallery'); }}>
                    <span>🖼️</span> Galerie
                  </a>
                </div>
              </div>

              {/* DROPDOWN ACTIVITÉS */}
              <div className="nav-dropdown">
                <button 
                  className={`dropdown-toggle ${activeDropdown === 'activities' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDropdown('activities');
                  }}
                >
                  <span>🎭</span> Activités
                  <span className="dropdown-arrow">▼</span>
                </button>
                <div className={`dropdown-menu ${activeDropdown === 'activities' ? 'active' : ''}`}>
                  <a href="/events" onClick={(e) => { e.preventDefault(); navigateTo('/events'); }}>
                    <span>🎵</span> Concerts
                  </a>
                  <a href="/blog" onClick={(e) => { e.preventDefault(); navigateTo('/blog'); }}>
                    <span>📰</span> Blog
                  </a>
                  <a href="/spirituality" onClick={(e) => { e.preventDefault(); navigateTo('/spirituality'); }}>
                    <span>🙏</span> Spiritualité
                  </a>
                </div>
              </div>

              {/* Séparateur visuel */}
              <div className="nav-divider"></div>
            </>
          )}

          {/* État de connexion - TOUJOURS VISIBLE */}
          {user ? (
            // Utilisateur connecté
            <div className="nav-dropdown user-menu">
              <button 
                className={`dropdown-toggle user-avatar-toggle ${activeDropdown === 'user' ? 'active' : ''}`}
                onClick={handleUserClick}
              >
                <div className="user-avatar">
                  {user.member?.firstName?.charAt(0)?.toUpperCase() || user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                {!isMobile && <span className="dropdown-arrow">▼</span>}
              </button>
              <div className={`dropdown-menu user-dropdown ${activeDropdown === 'user' ? 'active' : ''}`}>
                <div className="user-info">
                  <strong>{user.member?.firstName || user.name || user.email}</strong>
                  {user.member?.firstName && <span>{user.email}</span>}
                </div>
                <div className="dropdown-divider"></div>
                <a href="/dashboard" onClick={(e) => { e.preventDefault(); navigateTo('/dashboard'); }}>
                  <span>📊</span> Tableau de bord
                </a>
                <a href="/profile" onClick={(e) => { e.preventDefault(); navigateTo('/profile'); }}>
                  <span>⚙️</span> Mon profil
                </a>
                {(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
                  <a href="/admin" onClick={(e) => { e.preventDefault(); navigateTo('/admin'); }}>
                    <span>👑</span> Administration
                  </a>
                )}
                <div className="dropdown-divider"></div>
                <button 
                  onClick={handleLogout}
                  className="logout-btn"
                >
                  <span>🚪</span> Déconnexion
                </button>
              </div>
            </div>
          ) : (
            // Utilisateur NON connecté
            <div className="nav-dropdown login-menu">
              <button 
                className={`dropdown-toggle login-icon-toggle ${activeDropdown === 'login' ? 'active' : ''}`}
                onClick={handleLoginClick}
              >
                {/* ICÔNE DE CONNEXION - TOUJOURS VISIBLE */}
                <div className="login-icon-container">
                  <img 
                    src="/images/icone-connexion.png" 
                    alt="Connexion" 
                    className="login-icon-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="login-icon-fallback">🔐</div>
                </div>
                {!isMobile && <span className="dropdown-arrow">▼</span>}
              </button>
              <div className={`dropdown-menu login-dropdown ${activeDropdown === 'login' ? 'active' : ''}`}>
                <a href="/login" onClick={(e) => { e.preventDefault(); navigateTo('/login'); }}>
                  <span>🔐</span> Se connecter
                </a>
                <a href="/register" onClick={(e) => { e.preventDefault(); navigateTo('/register'); }}>
                  <span>📝</span> S'inscrire
                </a>
                <div className="dropdown-divider"></div>
                <a href="/contact" onClick={(e) => { e.preventDefault(); navigateTo('/contact'); }}>
                  <span>📞</span> Contact
                </a>
              </div>
            </div>
          )}

          {/* Navigation mobile - Dans le menu déroulant */}
          {isMobile && isMenuOpen && (
            <div className="mobile-nav-content">
              <a href="/" onClick={(e) => { e.preventDefault(); navigateTo('/'); }}>
                <span>🏠</span> Accueil
              </a>
              
              <div className="mobile-nav-section">
                <h4>🌟 Découverte</h4>
                <a href="/about" onClick={(e) => { e.preventDefault(); navigateTo('/about'); }}>
                  <span>ℹ️</span> À Propos
                </a>
                <a href="/repertoire" onClick={(e) => { e.preventDefault(); navigateTo('/repertoire'); }}>
                  <span>📜</span> Répertoire
                </a>
                <a href="/gallery" onClick={(e) => { e.preventDefault(); navigateTo('/gallery'); }}>
                  <span>🖼️</span> Galerie
                </a>
              </div>

              <div className="mobile-nav-section">
                <h4>🎭 Activités</h4>
                <a href="/events" onClick={(e) => { e.preventDefault(); navigateTo('/events'); }}>
                  <span>🎵</span> Concerts
                </a>
                <a href="/blog" onClick={(e) => { e.preventDefault(); navigateTo('/blog'); }}>
                  <span>📰</span> Blog
                </a>
                <a href="/spirituality" onClick={(e) => { e.preventDefault(); navigateTo('/spirituality'); }}>
                  <span>🙏</span> Spiritualité
                </a>
              </div>
            </div>
          )}
        </nav>
      </div>

      {isMenuOpen && isMobile && (
        <div className="menu-overlay" onClick={closeMenu}></div>
      )}
    </header>
  );
};

export default Header;