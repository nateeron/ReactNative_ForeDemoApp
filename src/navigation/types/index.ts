import { NavigatorScreenParams } from '@react-navigation/native';

// Auth Stack
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  ResetPassword: { token: string };
  BiometricSetup: undefined;
};

// Main App Stack
export type MainStackParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  VideoPlayer: { videoUrl: string; title?: string };
  ImageViewer: { imageUrl: string; title?: string };
  Map: { initialLocation?: { latitude: number; longitude: number } };
  Tracking: undefined;
  Charts: undefined;
  Chat: { roomId: string; roomName: string };
  ChatList: undefined;
  Camera: undefined;
  Permissions: undefined;
};

// Tab Navigator
export type TabParamList = {
  HomeTab: NavigatorScreenParams<MainStackParamList>;
  MapTab: NavigatorScreenParams<MainStackParamList>;
  ChatTab: NavigatorScreenParams<MainStackParamList>;
  ProfileTab: NavigatorScreenParams<MainStackParamList>;
};

// Root Navigator
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<TabParamList>;
  Loading: undefined;
};

// Drawer Navigator (if using drawer)
export type DrawerParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  Settings: undefined;
  Help: undefined;
  About: undefined;
};

// Modal Stack
export type ModalStackParamList = {
  ImagePicker: undefined;
  VideoRecorder: undefined;
  LocationPicker: undefined;
  ShareModal: { content: any };
};

// Combined Root Navigator
export type AppNavigatorParamList = {
  Root: NavigatorScreenParams<RootStackParamList>;
  Modals: NavigatorScreenParams<ModalStackParamList>;
};

// Navigation Props
export type NavigationProps<T extends keyof any> = {
  navigation: any;
  route: {
    params: T extends keyof any ? any : never;
  };
};

// Screen Props
export type ScreenProps<T extends keyof any> = {
  navigation: any;
  route: {
    params: T extends keyof any ? any : never;
  };
};
