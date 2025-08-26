import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '@contexts/AuthContext';
import { useTheme } from '@hooks/useTheme';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { BiometricService } from '@services/BiometricService';

const BiometricSetupScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [biometricType, setBiometricType] = useState<string>('');
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false);

  const { setupBiometric, skipBiometricSetup } = useAuth();
  const { colors, spacing, typography } = useTheme();

  useEffect(() => {
    checkBiometricAvailability();
  }, []);

  const checkBiometricAvailability = async () => {
    try {
      const available = await BiometricService.isBiometricAvailable();
      setIsBiometricAvailable(available);
      
      if (available) {
        const type = await BiometricService.getBiometricType();
        setBiometricType(type);
      }
    } catch (error) {
      console.log('Biometric not available:', error);
      setIsBiometricAvailable(false);
    }
  };

  const handleSetupBiometric = async () => {
    setIsLoading(true);
    try {
      await setupBiometric();
      Alert.alert(
        'Success',
        'Biometric authentication has been set up successfully!',
        [
          {
            text: 'Continue',
            onPress: () => {
              // Navigate to main app
            },
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Setup Failed', error.message || 'Failed to setup biometric authentication');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkipSetup = () => {
    Alert.alert(
      'Skip Biometric Setup',
      'You can always enable biometric authentication later in settings. Are you sure you want to skip?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Skip',
          onPress: async () => {
            try {
              await skipBiometricSetup();
              // Navigate to main app
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to skip setup');
            }
          },
        },
      ]
    );
  };

  const getBiometricIcon = () => {
    switch (biometricType.toLowerCase()) {
      case 'faceid':
        return 'face';
      case 'touchid':
      case 'fingerprint':
        return 'fingerprint';
      default:
        return 'security';
    }
  };

  const getBiometricTitle = () => {
    switch (biometricType.toLowerCase()) {
      case 'faceid':
        return 'Face ID';
      case 'touchid':
        return 'Touch ID';
      case 'fingerprint':
        return 'Fingerprint';
      default:
        return 'Biometric';
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <LoadingSpinner size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: colors.primary + '20' }]}>
            <Icon name={getBiometricIcon()} size={60} color={colors.primary} />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            Setup {getBiometricTitle()}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Enable {getBiometricTitle()} for quick and secure access to your account
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.benefitsContainer}>
            <Text style={[styles.benefitsTitle, { color: colors.text }]}>Benefits:</Text>
            
            <View style={styles.benefitItem}>
              <Icon name="check-circle" size={20} color={colors.primary} />
              <Text style={[styles.benefitText, { color: colors.textSecondary }]}>
                Quick and secure login
              </Text>
            </View>
            
            <View style={styles.benefitItem}>
              <Icon name="check-circle" size={20} color={colors.primary} />
              <Text style={[styles.benefitText, { color: colors.textSecondary }]}>
                No need to remember passwords
              </Text>
            </View>
            
            <View style={styles.benefitItem}>
              <Icon name="check-circle" size={20} color={colors.primary} />
              <Text style={[styles.benefitText, { color: colors.textSecondary }]}>
                Enhanced security
              </Text>
            </View>
          </View>

          {isBiometricAvailable ? (
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.setupButton, { backgroundColor: colors.primary }]}
                onPress={handleSetupBiometric}
              >
                <Icon name={getBiometricIcon()} size={24} color="white" />
                <Text style={styles.setupButtonText}>Setup {getBiometricTitle()}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.skipButton, { borderColor: colors.border }]}
                onPress={handleSkipSetup}
              >
                <Text style={[styles.skipButtonText, { color: colors.textSecondary }]}>
                  Skip for now
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.unavailableContainer}>
              <Icon name="warning" size={40} color={colors.warning || '#FFA500'} />
              <Text style={[styles.unavailableTitle, { color: colors.text }]}>
                {getBiometricTitle()} Not Available
              </Text>
              <Text style={[styles.unavailableText, { color: colors.textSecondary }]}>
                Your device doesn't support {getBiometricTitle()} or it's not properly configured.
              </Text>
              
              <TouchableOpacity
                style={[styles.continueButton, { backgroundColor: colors.primary }]}
                onPress={handleSkipSetup}
              >
                <Text style={styles.continueButtonText}>Continue without Biometric</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  content: {
    flex: 1,
  },
  benefitsContainer: {
    marginBottom: 40,
  },
  benefitsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitText: {
    fontSize: 16,
    marginLeft: 12,
  },
  buttonContainer: {
    gap: 16,
  },
  setupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 12,
    gap: 12,
  },
  setupButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  skipButton: {
    borderWidth: 1,
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  unavailableContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  unavailableTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  unavailableText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  continueButton: {
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BiometricSetupScreen;
