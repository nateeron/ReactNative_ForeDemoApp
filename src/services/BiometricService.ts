
import * as LocalAuthentication from 'expo-local-authentication';

export interface BiometricResult {
  success: boolean;
  token?: string;
  error?: string;
}

class BiometricService {
  async isBiometricAvailable(): Promise<boolean> {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      return hasHardware && isEnrolled;
    } catch (error) {
      console.error('Error checking biometric availability:', error);
      return false;
    }
  }

  async getBiometryType(): Promise<string | null> {
    try {
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
        return 'fingerprint';
      } else if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
        return 'facial';
      }
      return null;
    } catch (error) {
      console.error('Error getting biometry type:', error);
      return null;
    }
  }

  async authenticate(promptMessage: string = 'Authenticate to continue'): Promise<BiometricResult> {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage,
        fallbackLabel: 'Use passcode',
        cancelLabel: 'Cancel',
      });

      if (result.success) {
        return {
          success: true,
          token: Date.now().toString(), // Generate a simple token for compatibility
        };
      } else {
        return {
          success: false,
          error: 'Authentication failed',
        };
      }
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Biometric authentication error',
      };
    }
  }

  async createKeys(): Promise<boolean> {
    // Expo LocalAuthentication doesn't support key creation
    // This is a placeholder for compatibility
    console.warn('Key creation not supported in Expo LocalAuthentication');
    return true;
  }

  async deleteKeys(): Promise<boolean> {
    // Expo LocalAuthentication doesn't support key deletion
    // This is a placeholder for compatibility
    console.warn('Key deletion not supported in Expo LocalAuthentication');
    return true;
  }

  async verifySignature(payload: string, signature: string): Promise<boolean> {
    // For Expo, we'll use simple authentication instead
    const result = await this.authenticate('Verify your identity');
    return result.success;
  }

  getBiometricTypeName(biometryType: string): string {
    switch (biometryType) {
      case 'fingerprint':
        return 'Fingerprint';
      case 'facial':
        return 'Face ID';
      default:
        return 'Biometric';
    }
  }
}

export const biometricService = new BiometricService();
export default biometricService;
