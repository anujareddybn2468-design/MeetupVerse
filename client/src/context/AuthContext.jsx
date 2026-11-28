import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/services';
import { MOCK_USER } from '../mocks/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('mv_token') || null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('mv_user');
    return saved ? JSON.parse(saved) : (import.meta.env.VITE_USE_MOCKS === 'true' ? MOCK_USER : null);
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('mv_token', token);
      // Fetch latest profile
      if (import.meta.env.VITE_USE_MOCKS !== 'true') {
        authAPI.getMe()
          .then(res => {
            setUser(res.data.user);
            localStorage.setItem('mv_user', JSON.stringify(res.data.user));
          })
          .catch(() => {});
      }
    } else {
      localStorage.removeItem('mv_token');
      localStorage.removeItem('mv_user');
    }
  }, [token]);

  const login = (jwtToken, userData) => {
    setToken(jwtToken);
    setUser(userData);
    localStorage.setItem('mv_token', jwtToken);
    localStorage.setItem('mv_user', JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('mv_token');
    localStorage.removeItem('mv_user');
  };

  const updateUser = (updatedFields) => {
    setUser(prev => {
      const merged = { ...prev, ...updatedFields };
      localStorage.setItem('mv_user', JSON.stringify(merged));
      return merged;
    });
  };

  // Helper check if Step 2 skills profile is finished
  const isProfileComplete = Boolean(
    user?.role &&
    user?.skills &&
    user?.skills.length >= 3 &&
    user?.strongestSkill
  );

  return (
    <AuthContext.Provider value={{ token, user, login, logout, updateUser, loading, isProfileComplete }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
