import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '@hooks/useTheme';

const TrackingScreen: React.FC = () => {
  const [isTracking, setIsTracking] = useState(false);
  const [trackingTime, setTrackingTime] = useState(0);
  const [distance, setDistance] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [currentLocation, setCurrentLocation] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const { colors, spacing, typography } = useTheme();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTracking) {
      interval = setInterval(() => {
        setTrackingTime(prev => prev + 1);
        // Simulate distance and speed updates
        setDistance(prev => prev + 0.01);
        setSpeed(Math.random() * 10 + 5);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking]);

  const toggleTracking = () => {
    setIsTracking(!isTracking);
    if (!isTracking) {
      setTrackingTime(0);
      setDistance(0);
    }
  };

  const stopTracking = () => {
    setIsTracking(false);
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDistance = (km: number) => {
    if (km < 1) {
      return `${(km * 1000).toFixed(0)}m`;
    }
    return `${km.toFixed(2)}km`;
  };

  const formatSpeed = (kmh: number) => {
    return `${kmh.toFixed(1)} km/h`;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Live Tracking</Text>
          <TouchableOpacity onPress={() => {}} style={styles.settingsButton}>
            <Icon name="settings" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Map Placeholder */}
        <View style={[styles.mapContainer, { backgroundColor: colors.surface }]}>
          <Icon name="map" size={64} color={colors.textSecondary} />
          <Text style={[styles.mapText, { color: colors.textSecondary }]}>
            Map View
          </Text>
          <Text style={[styles.locationText, { color: colors.textSecondary }]}>
            {currentLocation.latitude.toFixed(4)}, {currentLocation.longitude.toFixed(4)}
          </Text>
        </View>

        {/* Tracking Stats */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Icon name="timer" size={32} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {formatTime(trackingTime)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Duration
            </Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Icon name="straighten" size={32} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {formatDistance(distance)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Distance
            </Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Icon name="speed" size={32} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {formatSpeed(speed)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Speed
            </Text>
          </View>
        </View>

        {/* Tracking Controls */}
        <View style={styles.controlsContainer}>
          {!isTracking ? (
            <TouchableOpacity
              style={[styles.startButton, { backgroundColor: colors.primary }]}
              onPress={toggleTracking}
            >
              <Icon name="play-arrow" size={32} color="white" />
              <Text style={styles.startButtonText}>Start Tracking</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.trackingControls}>
              <TouchableOpacity
                style={[styles.stopButton, { backgroundColor: colors.error }]}
                onPress={stopTracking}
              >
                <Icon name="stop" size={32} color="white" />
                <Text style={styles.stopButtonText}>Stop</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.pauseButton, { backgroundColor: colors.warning }]}
                onPress={toggleTracking}
              >
                <Icon name="pause" size={32} color="white" />
                <Text style={styles.pauseButtonText}>Pause</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Recent Tracks */}
        <View style={styles.recentTracksContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Tracks</Text>
          <View style={[styles.trackItem, { backgroundColor: colors.surface }]}>
            <View style={styles.trackInfo}>
              <Text style={[styles.trackTitle, { color: colors.text }]}>Morning Run</Text>
              <Text style={[styles.trackDetails, { color: colors.textSecondary }]}>
                5.2km • 32:15 • Today
              </Text>
            </View>
            <TouchableOpacity style={styles.trackButton}>
              <Icon name="play-arrow" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>
          
          <View style={[styles.trackItem, { backgroundColor: colors.surface }]}>
            <View style={styles.trackInfo}>
              <Text style={[styles.trackTitle, { color: colors.text }]}>Evening Walk</Text>
              <Text style={[styles.trackDetails, { color: colors.textSecondary }]}>
                2.1km • 18:42 • Yesterday
              </Text>
            </View>
            <TouchableOpacity style={styles.trackButton}>
              <Icon name="play-arrow" size={24} color={colors.primary} />
            </TouchableOpacity>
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
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  settingsButton: {
    padding: 8,
  },
  mapContainer: {
    height: 200,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
  },
  locationText: {
    fontSize: 14,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  controlsContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  trackingControls: {
    flexDirection: 'row',
    gap: 12,
  },
  stopButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  stopButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  pauseButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  pauseButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  recentTracksContainer: {
    marginHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  trackDetails: {
    fontSize: 14,
    marginTop: 2,
  },
  trackButton: {
    padding: 8,
  },
});

export default TrackingScreen;
