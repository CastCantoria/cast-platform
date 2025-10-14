import { useState, useEffect, createContext, useContext } from 'react'; 
 
const AuthContext = createContext(); 
 
export const useAuth = () =
  const context = useContext(AuthContext); 
  if (!context) { 
    throw new Error('useAuth must be used within an AuthProvider'); 
  } 
  return context; 
}; 
 
export const AuthProvider = ({ children }) =
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(false); 
 
  const login = async (credentials) =
    setLoading(true); 
    try { 
      const mockUser = { 
        id: '1', 
        name: 'Test User', 
        email: credentials.email, 
        role: 'USER' 
      }; 
      setUser(mockUser); 
      localStorage.setItem('user', JSON.stringify(mockUser)); 
      return { user: mockUser, token: 'mock-token' }; 
    } finally { 
      setLoading(false); 
    } 
  }; 
 
  const register = async (userData) =
    return { message: 'Inscription réussie' }; 
  }; 
 
  const logout = () =
    setUser(null); 
    localStorage.removeItem('user'); 
  }; 
 
  useEffect(() =
    const savedUser = localStorage.getItem('user'); 
    if (savedUser) { 
      setUser(JSON.parse(savedUser)); 
    } 
  }, []); 
 
  const value = { 
    user, 
    login, 
    register, 
    logout, 
    loading, 
    isAuthenticated: !!user 
  }; 
 
  return React.createElement(AuthContext.Provider, { value }, children); 
}; 
