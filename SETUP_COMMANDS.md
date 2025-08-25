# Quick Setup Commands

This document provides a quick reference for all essential setup commands for the React Native Modular App.

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone <repository-url>
cd ReactNativeApp

# 2. Install dependencies
npm install

# 3. Install Android dependencies
cd android && ./gradlew clean && cd ..

# 4. Start Metro bundler
npm start

# 5. Run on Android (in new terminal)
npm run android
```

## 📦 Package Installation Commands

### Core Dependencies
```bash
npm install react@18.2.0 react-native@0.72.6
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
npm install react-native-gesture-handler react-native-reanimated
```

### State Management
```bash
npm install @reduxjs/toolkit react-redux redux-persist
npm install react-native-async-storage react-native-keychain
```

### API & Networking
```bash
npm install axios socket.io-client
```

### UI & Components
```bash
npm install react-native-vector-icons react-native-linear-gradient
npm install react-native-modal react-native-toast-message
npm install react-native-loading-spinner-overlay
```

### Maps & Location
```bash
npm install react-native-maps react-native-geolocation-service
npm install react-native-permissions
```

### Media & Camera
```bash
npm install react-native-video react-native-image-crop-picker
npm install react-native-fast-image react-native-image-zoom-viewer
npm install react-native-camera react-native-device-info
```

### Charts & Analytics
```bash
npm install react-native-chart-kit victory-native react-native-svg
```

### Chat & Communication
```bash
npm install react-native-gifted-chat
```

### Authentication
```bash
npm install react-native-biometrics
```

### Development Dependencies
```bash
npm install --save-dev @types/react @types/react-test-renderer
npm install --save-dev @typescript-eslint/eslint-plugin @typescript-eslint/parser
npm install --save-dev eslint prettier jest babel-jest
npm install --save-dev @tsconfig/react-native typescript
```

## 🔧 Configuration Commands

### TypeScript Configuration
```bash
# Initialize TypeScript config
npx tsc --init

# Check TypeScript types
npm run type-check
```

### ESLint Setup
```bash
# Initialize ESLint
npx eslint --init

# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint -- --fix
```

### Metro Configuration
```bash
# Clear Metro cache
npx react-native start --reset-cache

# Start with clean cache
npm start -- --reset-cache
```

## 🏗️ Build Commands

### Development
```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios
```

### Production Build
```bash
# Clean build
npm run clean

# Build Android APK
npm run build-android

# Build Android AAB (Play Store)
cd android && ./gradlew bundleRelease
```

## 🧪 Testing Commands

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- --testPathPattern=LoginScreen

# Run tests in watch mode
npm test -- --watch
```

## 🔍 Debugging Commands

### React Native Debugger
```bash
# Install React Native Debugger (macOS)
brew install --cask react-native-debugger

# Start debugger
open "rndebugger://set-debugger-loc?host=localhost&port=8081"
```

### Flipper
```bash
# Install Flipper
# Download from: https://fbflipper.com/
```

## 🛠️ Troubleshooting Commands

### Cache Clearing
```bash
# Clear npm cache
npm cache clean --force

# Clear Metro cache
npx react-native start --reset-cache

# Clear Android build
cd android && ./gradlew clean && cd ..

# Clear all caches
rm -rf node_modules && npm install
```

### Permission Fixes (macOS/Linux)
```bash
# Fix Android SDK permissions
sudo chown -R $USER:$USER $ANDROID_HOME

# Fix npm permissions
sudo chown -R $USER:$USER ~/.npm
```

### Java Version Check
```bash
# Check Java version
java -version

# Set JAVA_HOME if needed
export JAVA_HOME=/path/to/your/jdk
```

## 📱 Device Commands

### Android Emulator
```bash
# List available AVDs
emulator -list-avds

# Start specific AVD
emulator -avd YourAVDName

# Start with GPU acceleration
emulator -avd YourAVDName -gpu host -accel on
```

### ADB Commands
```bash
# List connected devices
adb devices

# Install APK
adb install app-release.apk

# Uninstall app
adb uninstall com.yourapp.package

# View logs
adb logcat
```

## 🔄 Git Commands

### Setup
```bash
# Initialize git hooks
npm install --save-dev husky

# Add pre-commit hook
npx husky add .husky/pre-commit "npm run lint && npm run type-check"
```

### Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/new-feature
```

## 🌐 Environment Setup

### Environment Variables
```bash
# Create environment file
cp .env.example .env

# Edit environment file
nano .env
```

### Android Environment (Windows)
```cmd
set ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
set PATH=%PATH%;%ANDROID_HOME%\platform-tools
set PATH=%PATH%;%ANDROID_HOME%\tools
```

### Android Environment (macOS/Linux)
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
```

## 📋 Verification Commands

### Check Installations
```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check React Native CLI
npx react-native --version

# Check Java version
java -version

# Check Android SDK
echo $ANDROID_HOME
```

### Verify Project Setup
```bash
# Check TypeScript compilation
npm run type-check

# Check ESLint
npm run lint

# Check Metro bundler
npm start

# Check Android build
cd android && ./gradlew assembleDebug && cd ..
```

## 🚀 Performance Commands

### Enable Hermes
```bash
# In android/app/build.gradle
project.ext.react = [
    enableHermes: true
]
```

### Enable ProGuard
```bash
# In android/app/build.gradle
def enableProguardInReleaseBuilds = true
```

### Optimize Gradle
```bash
# In android/gradle.properties
org.gradle.jvmargs=-Xmx4096m -XX:MaxPermSize=4096m -XX:+HeapDumpOnOutOfMemoryError
org.gradle.daemon=true
org.gradle.parallel=true
org.gradle.configureondemand=true
```

---

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 🆘 Support

If you encounter issues:

1. Check the [Installation Guide](INSTALLATION.md)
2. Review the [README.md](README.md)
3. Search existing issues
4. Create a new issue with detailed information

---

**Happy Development! 🚀**
