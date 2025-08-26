import React, { useState } from 'react';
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

const ImageViewerScreen: React.FC = () => {
  const [showControls, setShowControls] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);
  
  const route = useRoute();
  const { imageUrl, title } = route.params as { imageUrl: string; title?: string };
  const { colors, spacing, typography } = useTheme();

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  const shareImage = () => {
    // Implement share functionality
    console.log('Share image');
  };

  const downloadImage = () => {
    // Implement download functionality
    console.log('Download image');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: 'black' }]}>
      <View style={styles.imageContainer}>
        {/* Image Placeholder */}
        <View style={[styles.imagePlaceholder, { backgroundColor: colors.surface }]}>
          <Icon name="image" size={80} color={colors.textSecondary} />
          <Text style={[styles.imageTitle, { color: colors.text }]}>
            {title || 'Image Viewer'}
          </Text>
          <Text style={[styles.imageUrl, { color: colors.textSecondary }]}>
            {imageUrl}
          </Text>
        </View>

        {/* Controls Overlay */}
        {showControls && (
          <View style={styles.controlsOverlay}>
            {/* Top Controls */}
            <View style={styles.topControls}>
              <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
                <Icon name="arrow-back" size={24} color="white" />
              </TouchableOpacity>
              <Text style={styles.imageTitleText} numberOfLines={1}>
                {title || 'Image Viewer'}
              </Text>
              <TouchableOpacity onPress={toggleZoom} style={styles.controlButton}>
                <Icon 
                  name={isZoomed ? 'zoom-out' : 'zoom-in'} 
                  size={24} 
                  color="white" 
                />
              </TouchableOpacity>
            </View>

            {/* Bottom Controls */}
            <View style={styles.bottomControls}>
              <View style={styles.bottomButtons}>
                <TouchableOpacity onPress={shareImage} style={styles.controlButton}>
                  <Icon name="share" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={downloadImage} style={styles.controlButton}>
                  <Icon name="download" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
                  <Icon name="favorite-border" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
                  <Icon name="more-vert" size={24} color="white" />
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
  imageContainer: {
    flex: 1,
    position: 'relative',
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  imageUrl: {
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
  imageTitleText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  bottomControls: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  controlButton: {
    padding: 12,
  },
  tapArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export default ImageViewerScreen;
