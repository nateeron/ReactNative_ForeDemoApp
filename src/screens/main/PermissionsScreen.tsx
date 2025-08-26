import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '@hooks/useTheme';

const PermissionsScreen: React.FC = () => {
  const [permissions, setPermissions] = useState({
    camera: true,
    location: true,
    microphone: false,
    notifications: true,
    storage: true,
    contacts: false,
  });

  const { colors, spacing, typography } = useTheme();

  const permissionItems = [
    {
      id: 'camera',
      title: 'Camera',
      description: 'Take photos and record videos',
      icon: 'camera-alt',
      required: true,
    },
    {
      id: 'location',
      title: 'Location',
      description: 'Access your location for maps and tracking',
      icon: 'location-on',
      required: true,
    },
    {
      id: 'microphone',
      title: 'Microphone',
      description: 'Record audio for voice messages and calls',
      icon: 'mic',
      required: false,
    },
    {
      id: 'notifications',
      title: 'Notifications',
      description: 'Receive push notifications for messages and updates',
      icon: 'notifications',
      required: false,
    },
    {
      id: 'storage',
      title: 'Storage',
      description: 'Save photos, videos, and files to your device',
      icon: 'folder',
      required: true,
    },
    {
      id: 'contacts',
      title: 'Contacts',
      description: 'Access your contacts for easy sharing',
      icon: 'contacts',
      required: false,
    },
  ];

  const togglePermission = (permissionId: string) => {
    if (permissionItems.find(p => p.id === permissionId)?.required) {
      Alert.alert(
        'Required Permission',
        'This permission is required for the app to function properly.',
        [{ text: 'OK' }]
      );
      return;
    }

    setPermissions(prev => ({
      ...prev,
      [permissionId]: !prev[permissionId as keyof typeof prev],
    }));
  };

  const requestAllPermissions = () => {
    Alert.alert(
      'Request Permissions',
      'This will request all recommended permissions for the best app experience.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Request All',
          onPress: () => {
            setPermissions({
              camera: true,
              location: true,
              microphone: true,
              notifications: true,
              storage: true,
              contacts: true,
            });
          },
        },
      ]
    );
  };

  const renderPermissionItem = (item: any) => (
    <View key={item.id} style={[styles.permissionItem, { backgroundColor: colors.surface }]}>
      <View style={styles.permissionHeader}>
        <View style={[styles.permissionIcon, { backgroundColor: colors.primary + '20' }]}>
          <Icon name={item.icon} size={24} color={colors.primary} />
        </View>
        <View style={styles.permissionInfo}>
          <View style={styles.permissionTitleRow}>
            <Text style={[styles.permissionTitle, { color: colors.text }]}>
              {item.title}
            </Text>
            {item.required && (
              <View style={[styles.requiredBadge, { backgroundColor: colors.error }]}>
                <Text style={styles.requiredText}>Required</Text>
              </View>
            )}
          </View>
          <Text style={[styles.permissionDescription, { color: colors.textSecondary }]}>
            {item.description}
          </Text>
        </View>
      </View>
      
      <Switch
        value={permissions[item.id as keyof typeof permissions]}
        onValueChange={() => togglePermission(item.id)}
        trackColor={{ false: colors.border, true: colors.primary + '40' }}
        thumbColor={permissions[item.id as keyof typeof permissions] ? colors.primary : colors.textSecondary}
        disabled={item.required}
      />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Permissions</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            Manage app permissions for the best experience
          </Text>
        </View>

        {/* Permission Items */}
        <View style={styles.permissionsContainer}>
          {permissionItems.map(renderPermissionItem)}
        </View>

        {/* Request All Button */}
        <TouchableOpacity
          style={[styles.requestAllButton, { backgroundColor: colors.primary }]}
          onPress={requestAllPermissions}
        >
          <Icon name="check-circle" size={24} color="white" />
          <Text style={styles.requestAllText}>Request All Recommended Permissions</Text>
        </TouchableOpacity>

        {/* Info Section */}
        <View style={[styles.infoContainer, { backgroundColor: colors.surface }]}>
          <Icon name="info" size={24} color={colors.primary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            Required permissions are essential for core app functionality. You can change optional permissions anytime in your device settings.
          </Text>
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
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  permissionsContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  permissionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  permissionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  permissionInfo: {
    flex: 1,
  },
  permissionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  permissionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  requiredBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  requiredText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  permissionDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  requestAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 24,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  requestAllText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});

export default PermissionsScreen;
