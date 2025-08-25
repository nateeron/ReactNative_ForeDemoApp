import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { useTheme } from '@hooks/useTheme';

const LoadingScreen: React.FC = () => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LoadingSpinner size="large" fullScreen />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoadingScreen;
