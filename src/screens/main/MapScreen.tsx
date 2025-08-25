import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@store/index';
import { getCurrentLocation } from '@store/slices/locationSlice';
import { useTheme } from '@hooks/useTheme';
import { LoadingSpinner } from '@components/common/LoadingSpinner';

const MapScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const { colors } = useTheme();
  
  const { currentLocation } = useSelector((state: RootState) => state.location);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!currentLocation) {
      loadLocation();
    }
  }, []);

  const loadLocation = async () => {
    setLoading(true);
    try {
      await dispatch(getCurrentLocation()).unwrap();
    } catch (error) {
      Alert.alert('Error', 'Failed to get current location');
    } finally {
      setLoading(false);
    }
  };

  const handleTrackingPress = () => {
    navigation.navigate('Tracking' as never);
  };

  const handleChartsPress = () => {
    navigation.navigate('Charts' as never);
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Map</Text>
        <TouchableOpacity onPress={loadLocation}>
          <Icon name="my-location" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Map Placeholder */}
      <View style={[styles.mapContainer, { backgroundColor: colors.surface }]}>
        <Icon name="map" size={64} color={colors.textSecondary} />
        <Text style={[styles.mapPlaceholder, { color: colors.textSecondary }]}>
          Google Maps Integration
        </Text>
        <Text style={[styles.mapSubtitle, { color: colors.textSecondary }]}>
          This will show an interactive map with markers and real-time location updates
        </Text>
        
        {currentLocation && (
          <View style={styles.locationInfo}>
            <Text style={[styles.locationTitle, { color: colors.text }]}>
              Current Location:
            </Text>
            <Text style={[styles.locationText, { color: colors.textSecondary }]}>
              {currentLocation.latitude.toFixed(6)}, {currentLocation.longitude.toFixed(6)}
            </Text>
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.primary }]}
          onPress={handleTrackingPress}
        >
          <Icon name="gps-fixed" size={24} color="white" />
          <Text style={styles.actionButtonText}>Live Tracking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.secondary }]}
          onPress={handleChartsPress}
        >
          <Icon name="bar-chart" size={24} color="white" />
          <Text style={styles.actionButtonText}>Analytics</Text>
        </TouchableOpacity>
      </View>

      {/* Features List */}
      <View style={styles.featuresList}>
        <Text style={[styles.featuresTitle, { color: colors.text }]}>
          Map Features:
        </Text>
        {[
          'Interactive Google Maps',
          'Real-time location tracking',
          'Custom markers and pins',
          'Route visualization',
          'Location history',
          'Geofencing support',
          'Offline map support',
          'Multiple map styles',
        ].map((feature, index) => (
          <View key={index} style={styles.featureItem}>
            <Icon name="check-circle" size={16} color={colors.success} />
            <Text style={[styles.featureText, { color: colors.text }]}>
              {feature}
            </Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  mapContainer: {
    flex: 1,
    margin: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mapPlaceholder: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    textAlign: 'center',
  },
  mapSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
  },
  locationInfo: {
    marginTop: 20,
    padding: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 14,
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  featuresList: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    marginLeft: 8,
  },
});

export default MapScreen;
