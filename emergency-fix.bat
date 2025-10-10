@echo off
echo 🚨 CORRECTION URGENTE DES FICHIERS FRONTEND...
echo.

echo 🔧 Correction de useAuth.js...
cd frontend\src\hooks
echo. > useAuth.js
more >> useAuth.js <<EOF
import { useState, useEffect, createContext, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    // Simulation
    const mockUser = {
      id: '1', 
      name: 'Test User',
      email: credentials.email,
      role: 'USER'
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return { user: mockUser, token: 'mock-token' };
  };

  const register = async (userData) => {
    return { message: 'Inscription réussie' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login, 
    register,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
EOF

echo 🔧 Correction de Layout.jsx...
cd ..\components\layout
echo. > Layout.jsx
more >> Layout.jsx <<EOF
import { Outlet } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer';

const Layout = () => {
  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
EOF

echo 🔧 Création des pages de base...
cd ..\..\pages

echo. > Repertoire.jsx
more >> Repertoire.jsx <<EOF
const Repertoire = () => {
  return (
    <div className="repertoire">
      <div className="container">
        <h1>Répertoire</h1>
        <p>Notre répertoire musical...</p>
      </div>
    </div>
  );
};

export default Repertoire;
EOF

echo. > Concerts.jsx
more >> Concerts.jsx <<EOF
const Concerts = () => {
  return (
    <div className="concerts">
      <div className="container">
        <h1>Concerts</h1>
        <p>Nos prochains concerts...</p>
      </div>
    </div>
  );
};

export default Concerts;
EOF

echo. > Contact.jsx
more >> Contact.jsx <<EOF
const Contact = () => {
  return (
    <div className="contact">
      <div className="container">
        <h1>Contact</h1>
        <p>Contactez-nous...</p>
      </div>
    </div>
  );
};

export default Contact;
EOF

echo. > Blog.jsx
more >> Blog.jsx <<EOF
const Blog = () => {
  return (
    <div className="blog">
      <div className="container">
        <h1>Blog</h1>
        <p>Nos actualités...</p>
      </div>
    </div>
  );
};

export default Blog;
EOF

echo. > Spirituality.jsx
more >> Spirituality.jsx <<EOF
const Spirituality = () => {
  return (
    <div className="spirituality">
      <div className="container">
        <h1>Spiritualité</h1>
        <p>Notre approche spirituelle...</p>
      </div>
    </div>
  );
};

export default Spirituality;
EOF

echo. > Join.jsx
more >> Join.jsx <<EOF
const Join = () => {
  return (
    <div className="join">
      <div className="container">
        <h1>Rejoindre</h1>
        <p>Comment nous rejoindre...</p>
      </div>
    </div>
  );
};

export default Join;
EOF

echo 🔧 Correction de App.jsx...
cd ..
echo. > App.jsx
more >> App.jsx <<EOF
import { AuthProvider } from './hooks/useAuth';
import MainRouter from './router/MainRouter';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <MainRouter />
      </div>
    </AuthProvider>
  );
}

export default App;
EOF

echo 🔧 Correction de MainRouter.jsx...
cd router
echo. > MainRouter.jsx
more >> MainRouter.jsx <<EOF
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Home from '../pages/Home';
import About from '../pages/AboutCast';
import Repertoire from '../pages/Repertoire';
import Concerts from '../pages/Concerts';
import Gallery from '../pages/Gallery';
import Blog from '../pages/Blog';
import Contact from '../pages/Contact';
import Spirituality from '../pages/Spirituality';
import Join from '../pages/Join';
import MediaPartners from '../pages/MediaPartners';
import NotFound from '../pages/NotFound';

const MainRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="repertoire" element={<Repertoire />} />
          <Route path="concerts" element={<Concerts />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blog" element={<Blog />} />
          <Route path="spirituality" element={<Spirituality />} />
          <Route path="contact" element={<Contact />} />
          <Route path="join" element={<Join />} />
          <Route path="media-partners" element={<MediaPartners />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default MainRouter;
EOF

echo 🔧 Création des composants manquants...
cd ..\components

echo. > Header.jsx
more >> Header.jsx <<EOF
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/about', label: 'À propos' },
    { path: '/repertoire', label: 'Répertoire' },
    { path: '/concerts', label: 'Concerts' },
    { path: '/gallery', label: 'Galerie' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <h1>Cast Cantoria</h1>
        </Link>
        
        <nav className="nav">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={\`nav-link \${location.pathname === item.path ? 'active' : ''}\`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
EOF

echo. > Footer.jsx
more >> Footer.jsx <<EOF
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Cast Cantoria</h3>
            <p>Ensemble vocal dédié à l'excellence musicale</p>
          </div>
          
          <div className="footer-section">
            <h4>Navigation</h4>
            <Link to="/about">À propos</Link>
            <Link to="/concerts">Concerts</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Cast Cantoria. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
EOF

echo 🔧 Création des pages restantes...
cd ..\pages

echo. > Home.jsx
more >> Home.jsx <<EOF
const Home = () => {
  return (
    <div className="home">
      <div className="container">
        <h1>Bienvenue sur Cast Cantoria</h1>
        <p>Découvrez notre univers musical...</p>
      </div>
    </div>
  );
};

export default Home;
EOF

echo. > AboutCast.jsx
more >> AboutCast.jsx <<EOF
const AboutCast = () => {
  return (
    <div className="about">
      <div className="container">
        <h1>À propos de Cast Cantoria</h1>
        <p>Présentation de notre ensemble...</p>
      </div>
    </div>
  );
};

export default AboutCast;
EOF

echo. > Gallery.jsx
more >> Gallery.jsx <<EOF
const Gallery = () => {
  return (
    <div className="gallery">
      <div className="container">
        <h1>Galerie</h1>
        <p>Photos et vidéos...</p>
      </div>
    </div>
  );
};

export default Gallery;
EOF

echo. > MediaPartners.jsx
more >> MediaPartners.jsx <<EOF
const MediaPartners = () => {
  return (
    <div className="media-partners">
      <div className="container">
        <h1>Partenaires Médias</h1>
        <p>Nos partenaires...</p>
      </div>
    </div>
  );
};

export default MediaPartners;
EOF

echo. > NotFound.jsx
more >> NotFound.jsx <<EOF
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="container">
        <h1>404 - Page non trouvée</h1>
        <p>La page que vous recherchez n'existe pas.</p>
        <Link to="/" className="btn btn-primary">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
EOF

cd ..\..\..
echo.
echo ✅ CORRECTION TERMINÉE !
echo 🚀 Redémarrage du frontend...
cd frontend
npm run dev