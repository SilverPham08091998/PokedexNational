// Navigation - Main Bottom Tab Navigator
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from './types';
import { ScreenName } from './screenName';
import { HomeScreen, SearchScreen, FavoritesScreen } from '@presentation/screens/main';
import ProfileNavigator from './ProfileNavigator';
import { Colors } from '@commons';

const Tab = createBottomTabNavigator<MainTabParamList>();

const getTabBarIcon = (routeName: string, focused: boolean, color: string, size: number) => {
  let iconName: keyof typeof Ionicons.glyphMap;

  switch (routeName) {
    case ScreenName.Home:
      iconName = focused ? 'home' : 'home-outline';
      break;
    case ScreenName.Search:
      iconName = focused ? 'search' : 'search-outline';
      break;
    case ScreenName.Favorites:
      iconName = focused ? 'heart' : 'heart-outline';
      break;
    case ScreenName.Profile:
      iconName = focused ? 'person' : 'person-outline';
      break;
    default:
      iconName = 'help-outline';
  }

  return <Ionicons name={iconName} size={size} color={color} />;
};

const MainNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => getTabBarIcon(route.name, focused, color, size),
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopColor: Colors.border,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500' as const,
        },
      })}
    >
      <Tab.Screen name={ScreenName.Home} component={HomeScreen} />
      <Tab.Screen name={ScreenName.Search} component={SearchScreen} />
      <Tab.Screen name={ScreenName.Favorites} component={FavoritesScreen} />
      <Tab.Screen name={ScreenName.Profile} component={ProfileNavigator} />
    </Tab.Navigator>
  );
};

export default MainNavigator;
