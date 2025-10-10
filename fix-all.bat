@echo off
echo 🛠️ CORRECTION AUTOMATIQUE CAST CANTORIA...
echo.

echo 📦 Réinstallation BACKEND...
cd backend
rmdir /s /q node_modules >nul 2>&1
call npm install express cors dotenv bcryptjs jsonwebtoken joi multer cloudinary @prisma/client nodemon prisma --save-dev
cd ..

echo 📦 Réinstallation FRONTEND...
cd frontend
rmdir /s /q node_modules >nul 2>&1
call npm install
cd ..

echo 🗃️ Configuration base de données...
cd backend
call npx prisma generate
call npm run db:seed
cd ..

echo 🔧 Correction des fichiers problématiques...
cd frontend\src\hooks
echo Création useAuth.js corrigé...
more > useAuth.js <<EOF
import { useState, useEffect, createContext, useContext } from 'react';
import { authAPI } from '../services/api';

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
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (token) {
        const response = await authAPI.getProfile();
        setUser(response.data.user);
      }
    } catch (error) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    const response = await authAPI.login(credentials);
    const { token, user } = response.data;
    
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    
    return response.data;
  };

  const register = async (userData) => {
    const response = await authAPI.register(userData);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN',
    isMember: user?.role === 'MEMBER' || user?.role === 'ADMIN'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
EOF

cd ..\..\..
echo ✅ Correction terminée !
echo 🚀 Lancement: npm run dev
pause