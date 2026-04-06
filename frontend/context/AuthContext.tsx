'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi } from '@/lib/api';

interface Address {
  _id?: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault?: boolean;
}

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  gender?: string;
  addresses?: Address[];
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, phone: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      fetchUser(savedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  const fetchUser = async (authToken: string) => {
    setIsLoading(true);
    try {
      const data = await authApi.getProfile(authToken);
      // Backend returns { success: true, data: user }
      setUser(data.data || data.user);
      setToken(authToken);
    } catch {
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<void> => {
    const data = await authApi.login({ email, password });
    // Backend returns { success: true, data: { _id, name, email, phone, token } }
    const userData = data.data || data;
    setToken(userData.token);
    setUser({ _id: userData._id, name: userData.name, email: userData.email, phone: userData.phone });
    localStorage.setItem('token', userData.token);
  };

  const register = async (name: string, email: string, password: string, phone: string): Promise<void> => {
    const data = await authApi.register({ name, email, password, phone });
    const userData = data.data || data;
    setToken(userData.token);
    setUser({ _id: userData._id, name: userData.name, email: userData.email, phone: userData.phone });
    localStorage.setItem('token', userData.token);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) setUser({ ...user, ...data });
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
