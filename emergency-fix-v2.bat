@echo off
echo 🚨 CORRECTION URGENTE DES FICHIERS FRONTEND...
echo.

echo 🔧 Creation des fichiers corriges...
echo.

:: Création du dossier hooks s'il n'existe pas
if not exist "frontend\src\hooks" mkdir "frontend\src\hooks"

:: Fichier useAuth.js corrigé
echo Création de useAuth.js...
echo import { useState, useEffect, createContext, useContext } from 'react';> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo const AuthContext = createContext();>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo export const useAuth = () => {>> "frontend\src\hooks\useAuth.js"
echo   const context = useContext(AuthContext);>> "frontend\src\hooks\useAuth.js"
echo   if (!context) {>> "frontend\src\hooks\useAuth.js"
echo     throw new Error('useAuth must be used within an AuthProvider');>> "frontend\src\hooks\useAuth.js"
echo   }>> "frontend\src\hooks\useAuth.js"
echo   return context;>> "frontend\src\hooks\useAuth.js"
echo };>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo export const AuthProvider = ({ children }) => {>> "frontend\src\hooks\useAuth.js"
echo   const [user, setUser] = useState(null);>> "frontend\src\hooks\useAuth.js"
echo   const [loading, setLoading] = useState(true);>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo   useEffect(() => {>> "frontend\src\hooks\useAuth.js"
echo     const savedUser = localStorage.getItem('user');>> "frontend\src\hooks\useAuth.js"
echo     if (savedUser) {>> "frontend\src\hooks\useAuth.js"
echo       setUser(JSON.parse(savedUser));>> "frontend\src\hooks\useAuth.js"
echo     }>> "frontend\src\hooks\useAuth.js"
echo     setLoading(false);>> "frontend\src\hooks\useAuth.js"
echo   }, []);>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo   const login = async (credentials) => {>> "frontend\src\hooks\useAuth.js"
echo     const mockUser = {>> "frontend\src\hooks\useAuth.js"
echo       id: '1',>> "frontend\src\hooks\useAuth.js"
echo       name: 'Test User',>> "frontend\src\hooks\useAuth.js"
echo       email: credentials.email,>> "frontend\src\hooks\useAuth.js"
echo       role: 'USER'>> "frontend\src\hooks\useAuth.js"
echo     };>> "frontend\src\hooks\useAuth.js"
echo     setUser(mockUser);>> "frontend\src\hooks\useAuth.js"
echo     localStorage.setItem('user', JSON.stringify(mockUser));>> "frontend\src\hooks\useAuth.js"
echo     return { user: mockUser, token: 'mock-token' };>> "frontend\src\hooks\useAuth.js"
echo   };>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo   const register = async (userData) => {>> "frontend\src\hooks\useAuth.js"
echo     return { message: 'Inscription réussie' };>> "frontend\src\hooks\useAuth.js"
echo   };>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo   const logout = () => {>> "frontend\src\hooks\useAuth.js"
echo     setUser(null);>> "frontend\src\hooks\useAuth.js"
echo     localStorage.removeItem('user');>> "frontend\src\hooks\useAuth.js"
echo   };>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo   const value = {>> "frontend\src\hooks\useAuth.js"
echo     user,>> "frontend\src\hooks\useAuth.js"
echo     login,>> "frontend\src\hooks\useAuth.js"
echo     register,>> "frontend\src\hooks\useAuth.js"
echo     logout,>> "frontend\src\hooks\useAuth.js"
echo     loading,>> "frontend\src\hooks\useAuth.js"
echo     isAuthenticated: !!user>> "frontend\src\hooks\useAuth.js"
echo   };>> "frontend\src\hooks\useAuth.js"
echo.>> "frontend\src\hooks\useAuth.js"
echo   return (>> "frontend\src\hooks\useAuth.js"
echo     ^<AuthContext.Provider value={value}^> >> "frontend\src\hooks\useAuth.js"
echo       {children}>> "frontend\src\hooks\useAuth.js"
echo     ^</AuthContext.Provider^> >> "frontend\src\hooks\useAuth.js"
echo   );>> "frontend\src\hooks\useAuth.js"
echo };>> "frontend\src\hooks\useAuth.js"

echo ✅ useAuth.js créé

:: Création du dossier layout
if not exist "frontend\src\components\layout" mkdir "frontend\src\components\layout"

:: Fichier Layout.jsx
echo Création de Layout.jsx...
echo import { Outlet } from 'react-router-dom';> "frontend\src\components\layout\Layout.jsx"
echo import Header from '../Header';>> "frontend\src\components\layout\Layout.jsx"
echo import Footer from '../Footer';>> "frontend\src\components\layout\Layout.jsx"
echo.>> "frontend\src\components\layout\Layout.jsx"
echo const Layout = () => {>> "frontend\src\components\layout\Layout.jsx"
echo   return (>> "frontend\src\components\layout\Layout.jsx"
echo     ^<div className="layout"^> >> "frontend\src\components\layout\Layout.jsx"
echo       ^<Header /^> >> "frontend\src\components\layout\Layout.jsx"
echo       ^<main className="main-content"^> >> "frontend\src\components\layout\Layout.jsx"
echo         ^<Outlet /^> >> "frontend\src\components\layout\Layout.jsx"
echo       ^</main^> >> "frontend\src\components\layout\Layout.jsx"
echo       ^<Footer /^> >> "frontend\src\components\layout\Layout.jsx"
echo     ^</div^> >> "frontend\src\components\layout\Layout.jsx"
echo   );>> "frontend\src\components\layout\Layout.jsx"
echo };>> "frontend\src\components\layout\Layout.jsx"
echo.>> "frontend\src\components\layout\Layout.jsx"
echo export default Layout;>> "frontend\src\components\layout\Layout.jsx"

echo ✅ Layout.jsx créé

:: Pages simples
echo Création des pages de base...

echo const Repertoire = () => {> "frontend\src\pages\Repertoire.jsx"
echo   return (>> "frontend\src\pages\Repertoire.jsx"
echo     ^<div className="repertoire"^> >> "frontend\src\pages\Repertoire.jsx"
echo       ^<div className="container"^> >> "frontend\src\pages\Repertoire.jsx"
echo         ^<h1^>Répertoire^</h1^> >> "frontend\src\pages\Repertoire.jsx"
echo         ^<p^>Notre répertoire musical...^</p^> >> "frontend\src\pages\Repertoire.jsx"
echo       ^</div^> >> "frontend\src\pages\Repertoire.jsx"
echo     ^</div^> >> "frontend\src\pages\Repertoire.jsx"
echo   );>> "frontend\src\pages\Repertoire.jsx"
echo };>> "frontend\src\pages\Repertoire.jsx"
echo.>> "frontend\src\pages\Repertoire.jsx"
echo export default Repertoire;>> "frontend\src\pages\Repertoire.jsx"

echo const Concerts = () => {> "frontend\src\pages\Concerts.jsx"
echo   return (>> "frontend\src\pages\Concerts.jsx"
echo     ^<div className="concerts"^> >> "frontend\src\pages\Concerts.jsx"
echo       ^<div className="container"^> >> "frontend\src\pages\Concerts.jsx"
echo         ^<h1^>Concerts^</h1^> >> "frontend\src\pages\Concerts.jsx"
echo         ^<p^>Nos prochains concerts...^</p^> >> "frontend\src\pages\Concerts.jsx"
echo       ^</div^> >> "frontend\src\pages\Concerts.jsx"
echo     ^</div^> >> "frontend\src\pages\Concerts.jsx"
echo   );>> "frontend\src\pages\Concerts.jsx"
echo };>> "frontend\src\pages\Concerts.jsx"
echo.>> "frontend\src\pages\Concerts.jsx"
echo export default Concerts;>> "frontend\src\pages\Concerts.jsx"

echo const Contact = () => {> "frontend\src\pages\Contact.jsx"
echo   return (>> "frontend\src\pages\Contact.jsx"
echo     ^<div className="contact"^> >> "frontend\src\pages\Contact.jsx"
echo       ^<div className="container"^> >> "frontend\src\pages\Contact.jsx"
echo         ^<h1^>Contact^</h1^> >> "frontend\src\pages\Contact.jsx"
echo         ^<p^>Contactez-nous...^</p^> >> "frontend\src\pages\Contact.jsx"
echo       ^</div^> >> "frontend\src\pages\Contact.jsx"
echo     ^</div^> >> "frontend\src\pages\Contact.jsx"
echo   );>> "frontend\src\pages\Contact.jsx"
echo };>> "frontend\src\pages\Contact.jsx"
echo.>> "frontend\src\pages\Contact.jsx"
echo export default Contact;>> "frontend\src\pages\Contact.jsx"

echo const Blog = () => {> "frontend\src\pages\Blog.jsx"
echo   return (>> "frontend\src\pages\Blog.jsx"
echo     ^<div className="blog"^> >> "frontend\src\pages\Blog.jsx"
echo       ^<div className="container"^> >> "frontend\src\pages\Blog.jsx"
echo         ^<h1^>Blog^</h1^> >> "frontend\src\pages\Blog.jsx"
echo         ^<p^>Nos actualités...^</p^> >> "frontend\src\pages\Blog.jsx"
echo       ^</div^> >> "frontend\src\pages\Blog.jsx"
echo     ^</div^> >> "frontend\src\pages\Blog.jsx"
echo   );>> "frontend\src\pages\Blog.jsx"
echo };>> "frontend\src\pages\Blog.jsx"
echo.>> "frontend\src\pages\Blog.jsx"
echo export default Blog;>> "frontend\src\pages\Blog.jsx"

echo const Spirituality = () => {> "frontend\src\pages\Spirituality.jsx"
echo   return (>> "frontend\src\pages\Spirituality.jsx"
echo     ^<div className="spirituality"^> >> "frontend\src\pages\Spirituality.jsx"
echo       ^<div className="container"^> >> "frontend\src\pages\Spirituality.jsx"
echo         ^<h1^>Spiritualité^</h1^> >> "frontend\src\pages\Spirituality.jsx"
echo         ^<p^>Notre approche spirituelle...^</p^> >> "frontend\src\pages\Spirituality.jsx"
echo       ^</div^> >> "frontend\src\pages\Spirituality.jsx"
echo     ^</div^> >> "frontend\src\pages\Spirituality.jsx"
echo   );>> "frontend\src\pages\Spirituality.jsx"
echo };>> "frontend\src\pages\Spirituality.jsx"
echo.>> "frontend\src\pages\Spirituality.jsx"
echo export default Spirituality;>> "frontend\src\pages\Spirituality.jsx"

echo const Join = () => {> "frontend\src\pages\Join.jsx"
echo   return (>> "frontend\src\pages\Join.jsx"
echo     ^<div className="join"^> >> "frontend\src\pages\Join.jsx"
echo       ^<div className="container"^> >> "frontend\src\pages\Join.jsx"
echo         ^<h1^>Rejoindre^</h1^> >> "frontend\src\pages\Join.jsx"
echo         ^<p^>Comment nous rejoindre...^</p^> >> "frontend\src\pages\Join.jsx"
echo       ^</div^> >> "frontend\src\pages\Join.jsx"
echo     ^</div^> >> "frontend\src\pages\Join.jsx"
echo   );>> "frontend\src\pages\Join.jsx"
echo };>> "frontend\src\pages\Join.jsx"
echo.>> "frontend\src\pages\Join.jsx"
echo export default Join;>> "frontend\src\pages\Join.jsx"

echo ✅ Pages créées

echo.
echo 🎯 CORRECTION TERMINÉE !
echo.
echo 🚀 Maintenant, redémarrez manuellement le frontend :
echo    cd frontend
echo    npm run dev
echo.
pause