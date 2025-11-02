import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { storage, StorageKeys } from '../utils/storage';
import * as authApi from '../api/endpoints/auth';
import { IUser } from '../types/entities';
import { LoginRequest } from '../types/api';

interface AuthContextType {
  user: IUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updatedUser: IUser) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const userData = await storage.getObject<IUser>(StorageKeys.USER_DATA);
      if (userData) {
        setUser(userData);
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginRequest) => {
    try {
      const response = await authApi.login(credentials);

      if (response.statusCode === 201 || response.statusCode === 200) {
        const { access_token, refresh_token, user: userData } = response.data;

        // Save tokens and user data
        await storage.setItem(StorageKeys.ACCESS_TOKEN, access_token);
        await storage.setItem(StorageKeys.REFRESH_TOKEN, refresh_token);
        await storage.setObject(StorageKeys.USER_DATA, userData);

        setUser(userData);
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await storage.removeMultiple([
        StorageKeys.ACCESS_TOKEN,
        StorageKeys.REFRESH_TOKEN,
        StorageKeys.USER_DATA,
      ]);
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUser = (updatedUser: IUser) => {
    setUser(updatedUser);
    storage.setObject(StorageKeys.USER_DATA, updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
