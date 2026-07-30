import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>(() => {
    const savedToken = localStorage.getItem('catrent_token');
    const savedUser = localStorage.getItem('catrent_user');
    const userObj = savedUser ? JSON.parse(savedUser) : null;
    const primaryRole = userObj?.roles?.[0] || null;

    return {
      user: userObj,
      token: savedToken,
      isAuthenticated: !!savedToken,
      role: primaryRole,
    };
  });

  const login = (token: string, user: User) => {
    localStorage.setItem('catrent_token', token);
    localStorage.setItem('catrent_user', JSON.stringify(user));
    const primaryRole = user.roles?.[0] || null;
    setAuthState({
      user,
      token,
      isAuthenticated: true,
      role: primaryRole,
    });
  };

  const logout = () => {
    localStorage.removeItem('catrent_token');
    localStorage.removeItem('catrent_user');
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      role: null,
    });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
