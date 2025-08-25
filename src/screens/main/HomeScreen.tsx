import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@store/index';
import { getCurrentLocation } from '@store/slices/locationSlice';
import { useAuth } from '@contexts/AuthContext';
import { useTheme } from '@hooks/useTheme';
import { LoadingSpinner } from '@components/common/LoadingSpinner';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { user, logout } = useAuth();
  const { colors, spacing, typography } = useTheme();
  
  const { currentLocation, isTracking } = useSelector((state: RootState) => state.location);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      await dispatch(getCurrentLocation()).unwrap();
    } catch (error) {
      console.error('Failed to get location:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await loadInitialData();
    } finally {
      setRefreshing(false);
    }
  };

  const handleFeaturePress = (feature: string) => {
    switch (feature) {
      case 'video':
        navigation.navigate('VideoPlayer' as never, {
          videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
          title: 'Sample Video'
        } as never);
        break;
      case 'image':
        navigation.navigate('ImageViewer' as never, {
          imageUrl: 'https://picsum.photos/800/600',
          title: 'Sample Image'
        } as never);
        break;
      case 'map':
        navigation.navigate('Map' as never, {
          initialLocation: currentLocation ? {
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude
          } : undefined
        } as never);
        break;
      case 'tracking':
        navigation.navigate('Tracking' as never);
        break;
      case 'charts':
        navigation.navigate('Charts' as never);
        break;
      case 'chat':
        navigation.navigate('ChatList' as never);
        break;
      case 'camera':
        navigation.navigate('Camera' as never);
        break;
      case 'permissions':
        navigation.navigate('Permissions' as never);
        break;
      default:
        Alert.alert('Feature', `${feature} feature coming soon!`);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <LoadingSpinner size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.welcomeText, { color: colors.text }]}>
              Welcome back,
            </Text>
            <Text style={[styles.userName, { color: colors.text }]}>
              {user?.name || 'User'}
            </Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Icon name="logout" size={24} color={colors.error} />
          </TouchableOpacity>
        </View>

        {/* Location Status */}
        {currentLocation && (
          <View style={[styles.locationCard, { backgroundColor: colors.surface }]}>
            <Icon name="location-on" size={20} color={colors.primary} />
            <Text style={[styles.locationText, { color: colors.text }]}>
              {currentLocation.latitude.toFixed(6)}, {currentLocation.longitude.toFixed(6)}
            </Text>
            {isTracking && (
              <View style={[styles.trackingBadge, { backgroundColor: colors.success }]}>
                <Text style={styles.trackingText}>LIVE</Text>
              </View>
            )}
          </View>
        )}

        {/* Features Grid */}
        <View style={styles.featuresSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Features
          </Text>
          
          <View style={styles.featuresGrid}>
            {[
              { name: 'Video Player', icon: 'play-circle-outline', feature: 'video' },
              { name: 'Image Viewer', icon: 'image', feature: 'image' },
              { name: 'Maps', icon: 'map', feature: 'map' },
              { name: 'Live Tracking', icon: 'gps-fixed', feature: 'tracking' },
              { name: 'Charts', icon: 'bar-chart', feature: 'charts' },
              { name: 'Chat', icon: 'chat', feature: 'chat' },
              { name: 'Camera', icon: 'camera-alt', feature: 'camera' },
              { name: 'Permissions', icon: 'security', feature: 'permissions' },
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.featureCard, { backgroundColor: colors.surface }]}
                onPress={() => handleFeaturePress(item.feature)}
              >
                <Icon name={item.icon} size={32} color={colors.primary} />
                <Text style={[styles.featureText, { color: colors.text }]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Quick Stats
          </Text>
          
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>12</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                Messages
              </Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>5.2</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                km Traveled
              </Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>3</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                Active Chats
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  welcomeText: {
    fontSize: 16,
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  logoutButton: {
    padding: 8,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
  },
  locationText: {
    marginLeft: 8,
    flex: 1,
    fontSize: 14,
  },
  trackingBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trackingText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  featureText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
});

export default HomeScreen;
