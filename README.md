# React Native Modular App

A comprehensive React Native Android application with modular architecture, featuring authentication, real-time tracking, video playback, maps, chat functionality, and more.

## 🚀 Features

### Core Features
- **🔐 Authentication System**
  - JWT Token management with AsyncStorage/Keychain
  - Biometric authentication (Fingerprint/Face ID)
  - OAuth ready (Google, Facebook, Line)
  - Public/Private route navigation

- **📱 Responsive UI**
  - Responsive dimensions for multiple screen sizes
  - Safe area support
  - Theme system with light/dark mode
  - Modern UI components

- **🎥 Video Playback**
  - Support for MP4 and HLS streaming
  - Fullscreen controls
  - Seek functionality
  - Background playback

- **📍 Location Services**
  - GPS location tracking
  - Android permissions handling
  - Background location updates
  - Location history

- **🗺️ Maps & Tracking**
  - Google Maps integration
  - Custom markers and pins
  - Real-time location updates
  - Route tracking

- **💬 Real-time Chat**
  - WebSocket-based messaging
  - Image and file sharing
  - Typing indicators
  - Read receipts

- **📊 Charts & Analytics**
  - Line, bar, and pie charts
  - Real-time data visualization
  - Interactive graphs

- **📷 Camera & Media**
  - Photo and video capture
  - Image cropping and resizing
  - Media upload functionality
  - Device info access

## 🏗️ Project Structure

```
src/
├── api/                    # API configurations
├── components/             # Reusable UI components
│   ├── common/            # Common components (buttons, inputs, etc.)
│   ├── forms/             # Form components
│   └── charts/            # Chart components
├── config/                # App configuration files
├── constants/             # App constants and enums
├── contexts/              # React contexts
├── hooks/                 # Custom React hooks
├── navigation/            # Navigation configuration
│   └── types/            # Navigation type definitions
├── screens/               # App screens
│   ├── auth/             # Authentication screens
│   └── main/             # Main app screens
├── services/              # Business logic services
├── store/                 # Redux store configuration
│   └── slices/           # Redux slices
├── types/                 # TypeScript type definitions
├── utils/                 # Utility functions
└── assets/                # Images, icons, fonts
```

## 🛠️ Technology Stack

- **React Native** 0.72.6
- **TypeScript** 4.8.4
- **Redux Toolkit** - State management
- **React Navigation** v6 - Navigation
- **Axios** - HTTP client
- **Socket.IO** - Real-time communication
- **React Native Maps** - Map functionality
- **React Native Video** - Video playback
- **React Native Biometrics** - Biometric authentication
- **React Native Gifted Chat** - Chat UI
- **Victory Native** - Charts and graphs

## 📦 Installation

### Prerequisites

- Node.js >= 16
- React Native CLI
- Android Studio (for Android development)
- JDK 11 or newer

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ReactNativeApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install Android dependencies**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys and configuration
   ```

5. **Run the app**
   ```bash
   # Start Metro bundler
   npm start
   
   # Run on Android
   npm run android
   ```

## 🔧 Configuration

### Environment Variables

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

### Android Configuration

1. **Google Maps API Key**
   Add your Google Maps API key to `android/app/src/main/AndroidManifest.xml`:
   ```xml
   <meta-data
     android:name="com.google.android.geo.API_KEY"
     android:value="your_google_maps_api_key" />
   ```

2. **Permissions**
   Ensure required permissions are in `android/app/src/main/AndroidManifest.xml`:
   ```xml
   <uses-permission android:name="android.permission.INTERNET" />
   <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
   <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
   <uses-permission android:name="android.permission.CAMERA" />
   <uses-permission android:name="android.permission.RECORD_AUDIO" />
   <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
   ```

## 📱 Usage Examples

### Authentication

```typescript
import { useAuth } from '@contexts/AuthContext';

const LoginComponent = () => {
  const { login, loginWithBiometric, isAuthenticated } = useAuth();

  const handleLogin = async () => {
    try {
      await login('user@example.com', 'password');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleBiometricLogin = async () => {
    try {
      await loginWithBiometric();
    } catch (error) {
      console.error('Biometric login failed:', error);
    }
  };
};
```

### Location Tracking

```typescript
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentLocation, startLocationTracking } from '@store/slices/locationSlice';

const LocationComponent = () => {
  const dispatch = useDispatch();
  const { currentLocation, isTracking } = useSelector((state) => state.location);

  const handleGetLocation = async () => {
    try {
      await dispatch(getCurrentLocation()).unwrap();
    } catch (error) {
      console.error('Failed to get location:', error);
    }
  };

  const handleStartTracking = async () => {
    try {
      await dispatch(startLocationTracking()).unwrap();
    } catch (error) {
      console.error('Failed to start tracking:', error);
    }
  };
};
```

### API Calls

```typescript
import apiService from '@services/ApiService';

const UserService = {
  async getProfile() {
    const response = await apiService.get('/user/profile');
    return response.data;
  },

  async updateProfile(profileData) {
    const response = await apiService.put('/user/profile', profileData);
    return response.data;
  },

  async uploadAvatar(imageFile) {
    const formData = new FormData();
    formData.append('avatar', imageFile);
    
    const response = await apiService.upload('/user/avatar', formData);
    return response.data;
  }
};
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- --testPathPattern=LoginScreen
```

## 📦 Building for Production

### Android

```bash
# Clean build
npm run clean

# Build release APK
npm run build-android

# Build release AAB (for Play Store)
cd android && ./gradlew bundleRelease
```

## 🔍 Debugging

### React Native Debugger

1. Install React Native Debugger
2. Run the app in debug mode
3. Open React Native Debugger
4. Connect to the app

### Flipper

1. Install Flipper
2. Run the app
3. Open Flipper to inspect network, Redux state, and more

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Native Maps Documentation](https://github.com/react-native-maps/react-native-maps)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🔄 Updates

Stay updated with the latest changes by:

1. Following the repository
2. Checking the [Releases](https://github.com/your-repo/releases) page
3. Reading the [Changelog](CHANGELOG.md)

---

**Happy Coding! 🚀**
