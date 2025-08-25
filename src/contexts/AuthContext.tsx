import React, { createContext, useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@store/index';
import { login, logout, refreshToken } from '@store/slices/authSlice';
import { BiometricService } from '@services/BiometricService';
import { StorageService } from '@services/StorageService';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: any | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithBiometric: () => Promise<void>;
  logout: () => Promise<void>;
  enableBiometric: () => Promise<void>;
  isBiometricAvailable: boolean;
  biometricEnabled: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useDispatch();
  const { isAuthenticated, user, loading } = useSelector((state: RootState) => state.auth);
  
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      // Check if biometric is available
      const biometricAvailable = await BiometricService.isBiometricAvailable();
      setIsBiometricAvailable(biometricAvailable);

      // Check if user has stored credentials
      const storedCredentials = await StorageService.getBiometricCredentials();
      setBiometricEnabled(!!storedCredentials);

      // Check for existing token
      const token = await StorageService.getToken();
      if (token) {
        // Validate token with server
        const isValid = await validateToken(token);
        if (!isValid) {
          await StorageService.clearTokens();
        }
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
    } finally {
      setIsInitializing(false);
    }
  };

  const validateToken = async (token: string): Promise<boolean> => {
    try {
      // You can implement token validation logic here
      // For now, we'll assume the token is valid if it exists
      return true;
    } catch (error) {
      return false;
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      await dispatch(login({ email, password })).unwrap();
    } catch (error) {
      throw error;
    }
  };

  const handleBiometricLogin = async () => {
    try {
      const credentials = await StorageService.getBiometricCredentials();
      if (!credentials) {
        throw new Error('No stored credentials found');
      }

      await handleLogin(credentials.username, credentials.password);
    } catch (error) {
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      await StorageService.clearAllData();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleEnableBiometric = async () => {
    try {
      if (!isAuthenticated || !user) {
        throw new Error('User must be logged in to enable biometric');
      }

      const biometricResult = await BiometricService.authenticate();
      if (!biometricResult.success) {
        throw new Error('Biometric authentication failed');
      }

      // Store credentials securely
      await StorageService.saveBiometricCredentials({
        username: user.email,
        password: '', // You might want to store a secure token instead
      });

      setBiometricEnabled(true);
    } catch (error) {
      throw error;
    }
  };

  const value: AuthContextType = {
    isAuthenticated,
    isLoading: loading || isInitializing,
    user,
    login: handleLogin,
    loginWithBiometric: handleBiometricLogin,
    logout: handleLogout,
    enableBiometric: handleEnableBiometric,
    isBiometricAvailable,
    biometricEnabled,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
