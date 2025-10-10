import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import Layout from '../components/layout/Layout';
import AdminLayout from '../components/layout/AdminLayout';

// Pages publiques
import Home from '../pages/Home';
import AboutCast from '../pages/AboutCast';
import Concerts from '../pages/Concerts';
import Repertoire from '../pages/Repertoire';
import Spirituality from '../pages/Spirituality';
import Gallery from '../pages/Gallery';
import Blog from '../pages/Blog';
import Contact from '../pages/Contact';
import Join from '../pages/Join';

// Pages d'authentification
import Login from '../pages/Login';
import Register from '../pages/Register';
import AuthSuccess from '../pages/AuthSuccess';

// Pages protégées
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';

// Pages admin
import AdminDashboard from '../pages/admin/AdminDashboard';

// Pages d'erreur
import NotFound from '../pages/NotFound';
import Unauthorized from '../pages/Unauthorized';

// Composants d'authentification
import RequireAuth from '../components/auth/RequireAuth';

const MainRouter = () => {
  return (
    <Routes>
      {/* Routes publiques avec layout principal */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="a-propos" element={<AboutCast />} />
        <Route path="concerts" element={<Concerts />} />
        <Route path="repertoire" element={<Repertoire />} />
        <Route path="spiritualite" element={<Spirituality />} />
        <Route path="galerie" element={<Gallery />} />
        <Route path="blog" element={<Blog />} />
        <Route path="contact" element={<Contact />} />
        <Route path="rejoindre" element={<Join />} />
        
        {/* Routes d'authentification */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="auth-success" element={<AuthSuccess />} />
      </Route>

      {/* Routes protégées - Dashboard membre */}
      <Route path="/dashboard" element={
        <RequireAuth>
          <Layout />
        </RequireAuth>
      }>
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* Routes administrateur avec layout admin */}
      <Route path="/admin" element={
        <RequireAuth allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
          <AdminLayout />
        </RequireAuth>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
      </Route>

      {/* Routes d'erreur */}
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};

export default MainRouter;