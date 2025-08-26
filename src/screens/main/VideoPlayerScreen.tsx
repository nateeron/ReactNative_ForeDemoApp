import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '@hooks/useTheme';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const VideoPlayerScreen: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const route = useRoute();
  const { videoUrl, title } = route.params as { videoUrl: string; title?: string };
  const { colors, spacing, typography } = useTheme();

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      StatusBar.setHidden(true);
    } else {
      StatusBar.setHidden(false);
    }
  };

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: 'black' }]}>
      <View style={styles.videoContainer}>
        {/* Video Placeholder */}
        <View style={[styles.videoPlaceholder, { backgroundColor: colors.surface }]}>
          <Icon name="play-circle-outline" size={80} color={colors.textSecondary} />
          <Text style={[styles.videoTitle, { color: colors.text }]}>
            {title || 'Video Player'}
          </Text>
          <Text style={[styles.videoUrl, { color: colors.textSecondary }]}>
            {videoUrl}
          </Text>
        </View>

        {/* Video Controls Overlay */}
        {showControls && (
          <View style={styles.controlsOverlay}>
            {/* Top Controls */}
            <View style={styles.topControls}>
              <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
                <Icon name="arrow-back" size={24} color="white" />
              </TouchableOpacity>
              <Text style={styles.videoTitleText} numberOfLines={1}>
                {title || 'Video Player'}
              </Text>
              <TouchableOpacity onPress={toggleFullscreen} style={styles.controlButton}>
                <Icon 
                  name={isFullscreen ? 'fullscreen-exit' : 'fullscreen'} 
                  size={24} 
                  color="white" 
                />
              </TouchableOpacity>
            </View>

            {/* Center Play Button */}
            <TouchableOpacity onPress={togglePlayPause} style={styles.centerPlayButton}>
              <Icon 
                name={isPlaying ? 'pause' : 'play-arrow'} 
                size={48} 
                color="white" 
              />
            </TouchableOpacity>

            {/* Bottom Controls */}
            <View style={styles.bottomControls}>
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${(currentTime / duration) * 100}%` }]} />
                </View>
                <View style={styles.timeContainer}>
                  <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
                  <Text style={styles.timeText}>{formatTime(duration)}</Text>
                </View>
              </View>
              
              <View style={styles.bottomButtons}>
                <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
                  <Icon name="skip-previous" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={togglePlayPause} style={styles.controlButton}>
                  <Icon 
                    name={isPlaying ? 'pause' : 'play-arrow'} 
                    size={32} 
                    color="white" 
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
                  <Icon name="skip-next" size={24} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Tap to show/hide controls */}
        <TouchableOpacity 
          style={styles.tapArea} 
          onPress={toggleControls}
          activeOpacity={1}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  videoContainer: {
    flex: 1,
    position: 'relative',
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  videoUrl: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  videoTitleText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  centerPlayButton: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomControls: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 2,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    color: 'white',
    fontSize: 12,
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 32,
  },
  controlButton: {
    padding: 8,
  },
  tapArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export default VideoPlayerScreen;
