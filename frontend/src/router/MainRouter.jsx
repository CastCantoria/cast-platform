import React from 'react';
import { Routes, Route } from 'react-router-dom'; // ← Supprimez BrowserRouter
import { AuthProvider } from '../contexts/AuthContext';
import Layout from '../components/layout/Layout';
import AdminLayout from '../components/layout/AdminLayout';
import RequireAuth from '../components/auth/RequireAuth';

// Pages publiques
import Home from '../pages/Home';
import AboutCast from '../pages/AboutCast';
import Concerts from '../pages/Concerts';
import Repertoire from '../pages/Repertoire';
import Gallery from '../pages/Gallery';
import Spirituality from '../pages/Spirituality';
import Contact from '../pages/Contact';
import Join from '../pages/Join';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';
import Unauthorized from '../pages/Unauthorized';

// Pages protégées
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import MemberDashboard from '../pages/member/MemberDashboard';
import MemberForm from '../pages/member/MemberForm';
import AdminDashboard from '../pages/admin/AdminDashboard';
import UserManagement from '../pages/admin/UserManagement';

const MainRouter = () => {
  return (
    // ← SUPPRIMEZ <Router> ici
    <AuthProvider>
      <Routes>
        {/* ==================== ROUTES PUBLIQUES ==================== */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutCast />} />
          <Route path="concerts" element={<Concerts />} />
          <Route path="repertoire" element={<Repertoire />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="spirituality" element={<Spirituality />} />
          <Route path="contact" element={<Contact />} />
          <Route path="join" element={<Join />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="unauthorized" element={<Unauthorized />} />
        </Route>

        {/* ==================== ROUTES PROTÉGÉES - ESPACE MEMBRE ==================== */}
        <Route path="/dashboard" element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* ==================== ROUTES PROTÉGÉES - GESTION DES MEMBRES ==================== */}
        <Route path="/members" element={
          <RequireAuth requireModerator={true}>
            <Layout />
          </RequireAuth>
        }>
          <Route index element={<MemberDashboard />} />
          <Route path="add" element={<MemberForm />} />
          <Route path="edit/:id" element={<MemberForm />} />
        </Route>

        {/* ==================== ROUTES PROTÉGÉES - ADMINISTRATION ==================== */}
        <Route path="/admin" element={
          <RequireAuth requireAdmin={true}>
            <AdminLayout />
          </RequireAuth>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="settings" element={<div>Paramètres Admin</div>} />
        </Route>

        {/* ==================== ROUTE 404 ==================== */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
    // ← SUPPRIMEZ </Router> ici
  );
};

export default MainRouter;