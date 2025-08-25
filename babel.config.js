module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@': './src',
          '@components': './src/components',
          '@screens': './src/screens',
          '@services': './src/services',
          '@store': './src/store',
          '@utils': './src/utils',
          '@hooks': './src/hooks',
          '@types': './src/types',
          '@constants': './src/constants',
          '@assets': './src/assets',
          '@navigation': './src/navigation',
          '@contexts': './src/contexts',
          '@api': './src/api',
          '@config': './src/config',
        },
      },
    ],
    'react-native-reanimated/plugin',
    ],
  };
};
