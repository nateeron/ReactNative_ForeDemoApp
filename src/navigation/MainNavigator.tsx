import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';

import HomeScreen from '@screens/main/HomeScreen';
import MapScreen from '@screens/main/MapScreen';
import ChatListScreen from '@screens/main/ChatListScreen';
import ProfileScreen from '@screens/main/ProfileScreen';
import VideoPlayerScreen from '@screens/main/VideoPlayerScreen';
import ImageViewerScreen from '@screens/main/ImageViewerScreen';
import TrackingScreen from '@screens/main/TrackingScreen';
import ChartsScreen from '@screens/main/ChartsScreen';
import ChatScreen from '@screens/main/ChatScreen';
import CameraScreen from '@screens/main/CameraScreen';
import SettingsScreen from '@screens/main/SettingsScreen';
import PermissionsScreen from '@screens/main/PermissionsScreen';

import { TabParamList, MainStackParamList } from './types';
import { useTheme } from '@hooks/useTheme';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createStackNavigator<MainStackParamList>();

// Home Stack
const HomeStack: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="VideoPlayer" 
        component={VideoPlayerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ImageViewer" 
        component={ImageViewerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Camera" 
        component={CameraScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Permissions" 
        component={PermissionsScreen}
        options={{ title: 'Permissions' }}
      />
    </Stack.Navigator>
  );
};

// Map Stack
const MapStack: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Map" 
        component={MapScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Tracking" 
        component={TrackingScreen}
        options={{ title: 'Live Tracking' }}
      />
      <Stack.Screen 
        name="Charts" 
        component={ChartsScreen}
        options={{ title: 'Analytics' }}
      />
    </Stack.Navigator>
  );
};

// Chat Stack
const ChatStack: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ChatList" 
        component={ChatListScreen}
        options={{ title: 'Chats' }}
      />
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen}
        options={({ route }) => ({ title: route.params.roomName })}
      />
    </Stack.Navigator>
  );
};

// Profile Stack
const ProfileStack: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </Stack.Navigator>
  );
};

const MainNavigator: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'HomeTab':
              iconName = 'home';
              break;
            case 'MapTab':
              iconName = 'map';
              break;
            case 'ChatTab':
              iconName = 'chat';
              break;
            case 'ProfileTab':
              iconName = 'person';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeStack}
        options={{ title: 'Home' }}
      />
      <Tab.Screen 
        name="MapTab" 
        component={MapStack}
        options={{ title: 'Map' }}
      />
      <Tab.Screen 
        name="ChatTab" 
        component={ChatStack}
        options={{ title: 'Chat' }}
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileStack}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
