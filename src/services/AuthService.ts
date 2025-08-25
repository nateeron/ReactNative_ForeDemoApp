import apiService from './ApiService';
import { BiometricService } from './BiometricService';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
    avatar?: string;
  };
}

export interface OAuthData {
  provider: 'google' | 'facebook' | 'line';
  token: string;
  userData?: any;
}

class AuthService {
  // Email/Password Authentication
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/register', data);
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      await apiService.post('/auth/logout');
    } catch (error) {
      // Even if logout fails on server, we should clear local data
      console.warn('Logout request failed:', error);
    }
  }

  async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
    const response = await apiService.post<{ token: string; refreshToken: string }>('/auth/refresh', {
      refreshToken,
    });
    return response.data;
  }

  // OAuth Authentication
  async oauthLogin(oauthData: OAuthData): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/oauth', oauthData);
    return response.data;
  }

  // Biometric Authentication
  async biometricLogin(): Promise<AuthResponse> {
    const isBiometricAvailable = await BiometricService.isBiometricAvailable();
    if (!isBiometricAvailable) {
      throw new Error('Biometric authentication is not available');
    }

    const biometricResult = await BiometricService.authenticate();
    if (!biometricResult.success) {
      throw new Error('Biometric authentication failed');
    }

    // Get stored credentials and authenticate
    const response = await apiService.post<AuthResponse>('/auth/biometric', {
      biometricToken: biometricResult.token,
    });
    return response.data;
  }

  async enableBiometric(): Promise<void> {
    const isBiometricAvailable = await BiometricService.isBiometricAvailable();
    if (!isBiometricAvailable) {
      throw new Error('Biometric authentication is not available');
    }

    const biometricResult = await BiometricService.authenticate();
    if (!biometricResult.success) {
      throw new Error('Biometric authentication failed');
    }

    await apiService.post('/auth/enable-biometric', {
      biometricToken: biometricResult.token,
    });
  }

  // Password Reset
  async forgotPassword(email: string): Promise<void> {
    await apiService.post('/auth/forgot-password', { email });
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await apiService.post('/auth/reset-password', { token, newPassword });
  }

  // Email Verification
  async sendVerificationEmail(): Promise<void> {
    await apiService.post('/auth/send-verification');
  }

  async verifyEmail(token: string): Promise<void> {
    await apiService.post('/auth/verify-email', { token });
  }

  // Profile Management
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await apiService.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  }

  async updateProfile(profileData: Partial<{
    name: string;
    phone: string;
    avatar: string;
  }>): Promise<void> {
    await apiService.put('/auth/profile', profileData);
  }

  // Session Management
  async validateSession(): Promise<boolean> {
    try {
      await apiService.get('/auth/validate');
      return true;
    } catch (error) {
      return false;
    }
  }

  async revokeAllSessions(): Promise<void> {
    await apiService.post('/auth/revoke-all-sessions');
  }
}

export const authService = new AuthService();
export default authService;
