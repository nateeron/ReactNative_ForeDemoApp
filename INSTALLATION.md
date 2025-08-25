# Installation Guide

This guide will help you set up the React Native Modular App project on your development environment.

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (version 16 or higher)
   ```bash
   # Check Node.js version
   node --version
   # Should be >= 16.0.0
   ```

2. **npm** or **yarn**
   ```bash
   # Check npm version
   npm --version
   
   # Or check yarn version
   yarn --version
   ```

3. **React Native CLI**
   ```bash
   npm install -g @react-native-community/cli
   ```

4. **Android Studio** (for Android development)
   - Download from: https://developer.android.com/studio
   - Install Android SDK
   - Set up Android Virtual Device (AVD)

5. **Java Development Kit (JDK)** 11 or newer
   ```bash
   # Check Java version
   java -version
   ```

### Environment Variables

Set up the following environment variables:

**Windows:**
```cmd
set ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
set PATH=%PATH%;%ANDROID_HOME%\platform-tools
set PATH=%PATH%;%ANDROID_HOME%\tools
```

**macOS/Linux:**
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
```

## Project Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ReactNativeApp
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### 3. Install Android Dependencies

```bash
cd android
./gradlew clean
cd ..
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
API_BASE_URL=https://api.yourapp.com
API_TIMEOUT=10000

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Socket.IO
SOCKET_URL=wss://socket.yourapp.com

# OAuth Providers
GOOGLE_CLIENT_ID=your_google_client_id
FACEBOOK_APP_ID=your_facebook_app_id
LINE_CHANNEL_ID=your_line_channel_id
```

### 5. Android Configuration

#### Google Maps Setup

1. Get a Google Maps API key from the [Google Cloud Console](https://console.cloud.google.com/)
2. Add the API key to `android/app/src/main/AndroidManifest.xml`:

```xml
<application>
  <!-- ... other configurations ... -->
  <meta-data
    android:name="com.google.android.geo.API_KEY"
    android:value="your_google_maps_api_key" />
</application>
```

#### Permissions

Ensure the following permissions are in `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.VIBRATE" />
<uses-permission android:name="android.permission.WAKE_LOCK" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
```

### 6. iOS Configuration (if developing for iOS)

```bash
cd ios
pod install
cd ..
```

## Running the App

### Start Metro Bundler

```bash
npm start
# or
yarn start
```

### Run on Android

```bash
npm run android
# or
yarn android
```

### Run on iOS (macOS only)

```bash
npm run ios
# or
yarn ios
```

## Troubleshooting

### Common Issues

#### 1. Metro Bundler Issues

```bash
# Clear Metro cache
npx react-native start --reset-cache

# Or clear all caches
npm start -- --reset-cache
```

#### 2. Android Build Issues

```bash
# Clean Android build
cd android
./gradlew clean
cd ..

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules
npm install
```

#### 3. Permission Issues

If you encounter permission issues on macOS/Linux:

```bash
# Fix Android SDK permissions
sudo chown -R $USER:$USER $ANDROID_HOME

# Fix npm permissions
sudo chown -R $USER:$USER ~/.npm
```

#### 4. Java Version Issues

Ensure you're using JDK 11 or newer:

```bash
# Check Java version
java -version

# If using multiple Java versions, set JAVA_HOME
export JAVA_HOME=/path/to/your/jdk
```

#### 5. Android Emulator Issues

```bash
# List available AVDs
emulator -list-avds

# Start a specific AVD
emulator -avd YourAVDName

# Or start with specific options
emulator -avd YourAVDName -gpu host -accel on
```

### Performance Optimization

#### 1. Enable Hermes (Recommended)

In `android/app/build.gradle`:

```gradle
project.ext.react = [
    enableHermes: true
]
```

#### 2. Enable ProGuard for Release Builds

In `android/app/build.gradle`:

```gradle
def enableProguardInReleaseBuilds = true
```

#### 3. Configure Gradle Memory

In `android/gradle.properties`:

```properties
org.gradle.jvmargs=-Xmx4096m -XX:MaxPermSize=4096m -XX:+HeapDumpOnOutOfMemoryError
org.gradle.daemon=true
org.gradle.parallel=true
org.gradle.configureondemand=true
```

## Development Workflow

### 1. Code Quality

```bash
# Run ESLint
npm run lint

# Run TypeScript type checking
npm run type-check

# Run both
npm run lint && npm run type-check
```

### 2. Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- --testPathPattern=LoginScreen
```

### 3. Building for Production

#### Android APK

```bash
# Clean build
npm run clean

# Build release APK
npm run build-android

# Or manually
cd android
./gradlew assembleRelease
```

#### Android AAB (for Play Store)

```bash
cd android
./gradlew bundleRelease
```

### 4. Debugging

#### React Native Debugger

1. Install React Native Debugger
2. Run the app in debug mode
3. Open React Native Debugger
4. Connect to the app

#### Flipper

1. Install Flipper
2. Run the app
3. Open Flipper to inspect network, Redux state, and more

## Additional Setup

### 1. Git Hooks (Optional)

```bash
# Install husky for git hooks
npm install --save-dev husky

# Add pre-commit hook
npx husky add .husky/pre-commit "npm run lint && npm run type-check"
```

### 2. VS Code Extensions (Recommended)

Install the following VS Code extensions for better development experience:

- React Native Tools
- TypeScript and JavaScript Language Features
- ESLint
- Prettier
- Auto Rename Tag
- Bracket Pair Colorizer
- GitLens

### 3. Environment-Specific Configurations

Create environment-specific configuration files:

```bash
# Development
cp .env.example .env.development

# Staging
cp .env.example .env.staging

# Production
cp .env.example .env.production
```

## Support

If you encounter any issues during installation:

1. Check the [React Native documentation](https://reactnative.dev/docs/environment-setup)
2. Search existing [GitHub issues](https://github.com/your-repo/issues)
3. Create a new issue with detailed information about your problem

## Next Steps

After successful installation:

1. Review the [README.md](README.md) for project overview
2. Check the [API documentation](API.md) for backend integration
3. Explore the [component library](COMPONENTS.md) for UI components
4. Read the [testing guide](TESTING.md) for testing strategies

---

**Happy Coding! 🚀**
