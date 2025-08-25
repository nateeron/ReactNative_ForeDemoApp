import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

export interface StoredCredentials {
  username: string;
  password: string;
}

class StorageService {
  // Token Management
  async setToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem('token', token);
    } catch (error) {
      console.error('Error storing token:', error);
      throw error;
    }
  }

  async getToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('token');
    } catch (error) {
      console.error('Error retrieving token:', error);
      return null;
    }
  }

  async setRefreshToken(refreshToken: string): Promise<void> {
    try {
      await AsyncStorage.setItem('refreshToken', refreshToken);
    } catch (error) {
      console.error('Error storing refresh token:', error);
      throw error;
    }
  }

  async getRefreshToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('refreshToken');
    } catch (error) {
      console.error('Error retrieving refresh token:', error);
      return null;
    }
  }

  async clearTokens(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(['token', 'refreshToken']);
    } catch (error) {
      console.error('Error clearing tokens:', error);
      throw error;
    }
  }

  // User Data Management
  async setUserData(userData: any): Promise<void> {
    try {
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
    } catch (error) {
      console.error('Error storing user data:', error);
      throw error;
    }
  }

  async getUserData(): Promise<any | null> {
    try {
      const userData = await AsyncStorage.getItem('userData');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return null;
    }
  }

  async clearUserData(): Promise<void> {
    try {
      await AsyncStorage.removeItem('userData');
    } catch (error) {
      console.error('Error clearing user data:', error);
      throw error;
    }
  }

  // App Settings
  async setAppSettings(settings: any): Promise<void> {
    try {
      await AsyncStorage.setItem('appSettings', JSON.stringify(settings));
    } catch (error) {
      console.error('Error storing app settings:', error);
      throw error;
    }
  }

  async getAppSettings(): Promise<any | null> {
    try {
      const settings = await AsyncStorage.getItem('appSettings');
      return settings ? JSON.parse(settings) : null;
    } catch (error) {
      console.error('Error retrieving app settings:', error);
      return null;
    }
  }

  // Biometric Credentials (Keychain)
  async saveBiometricCredentials(credentials: StoredCredentials): Promise<void> {
    try {
      await Keychain.setInternetCredentials(
        'app_biometric_credentials',
        credentials.username,
        credentials.password
      );
    } catch (error) {
      console.error('Error saving biometric credentials:', error);
      throw error;
    }
  }

  async getBiometricCredentials(): Promise<StoredCredentials | null> {
    try {
      const credentials = await Keychain.getInternetCredentials('app_biometric_credentials');
      if (credentials) {
        return {
          username: credentials.username,
          password: credentials.password,
        };
      }
      return null;
    } catch (error) {
      console.error('Error retrieving biometric credentials:', error);
      return null;
    }
  }

  async clearBiometricCredentials(): Promise<void> {
    try {
      await Keychain.resetInternetCredentials('app_biometric_credentials');
    } catch (error) {
      console.error('Error clearing biometric credentials:', error);
      throw error;
    }
  }

  // Cache Management
  async setCacheData(key: string, data: any, expirationMinutes: number = 60): Promise<void> {
    try {
      const cacheItem = {
        data,
        timestamp: Date.now(),
        expirationMinutes,
      };
      await AsyncStorage.setItem(`cache_${key}`, JSON.stringify(cacheItem));
    } catch (error) {
      console.error('Error storing cache data:', error);
      throw error;
    }
  }

  async getCacheData(key: string): Promise<any | null> {
    try {
      const cacheItem = await AsyncStorage.getItem(`cache_${key}`);
      if (!cacheItem) return null;

      const parsed = JSON.parse(cacheItem);
      const isExpired = Date.now() - parsed.timestamp > parsed.expirationMinutes * 60 * 1000;

      if (isExpired) {
        await AsyncStorage.removeItem(`cache_${key}`);
        return null;
      }

      return parsed.data;
    } catch (error) {
      console.error('Error retrieving cache data:', error);
      return null;
    }
  }

  async clearCache(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const cacheKeys = keys.filter(key => key.startsWith('cache_'));
      if (cacheKeys.length > 0) {
        await AsyncStorage.multiRemove(cacheKeys);
      }
    } catch (error) {
      console.error('Error clearing cache:', error);
      throw error;
    }
  }

  // Clear All Data
  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.clear();
      await this.clearBiometricCredentials();
    } catch (error) {
      console.error('Error clearing all data:', error);
      throw error;
    }
  }

  // Migration Helper
  async migrateData(fromKey: string, toKey: string): Promise<void> {
    try {
      const data = await AsyncStorage.getItem(fromKey);
      if (data) {
        await AsyncStorage.setItem(toKey, data);
        await AsyncStorage.removeItem(fromKey);
      }
    } catch (error) {
      console.error('Error migrating data:', error);
      throw error;
    }
  }
}

export const storageService = new StorageService();
export default storageService;
