// frontend/src/utils/checkRoutes.js
export const checkAuthRoutes = () => {
  try {
    const LoginComponent = require('../components/auth/Login').default;
    const RegisterComponent = require('../components/auth/Register').default;
    const LoginPage = require('../pages/Login').default;
    const RegisterPage = require('../pages/Register').default;
    
    console.log('✅ Composants auth chargés avec succès');
    return true;
  } catch (error) {
    console.error('❌ Erreur de chargement:', error.message);
    return false;
  }
};