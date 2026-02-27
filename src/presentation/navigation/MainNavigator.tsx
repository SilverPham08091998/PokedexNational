// Navigation - Main Bottom Tab Navigator
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from './types';
import { ScreenName } from './screenName';
import HomeNavigator from './HomeNavigator';
import RegionNavigator from './RegionNavigator';
import FavoritesNavigator from './FavoritesNavigator';
import ProfileNavigator from './ProfileNavigator';
import { Colors } from '@commons';
import en from '@locales/en.json';

const Tab = createBottomTabNavigator<MainTabParamList>();

const getTabBarIcon = (routeName: string, focused: boolean, color: string, size: number) => {
  let iconName: keyof typeof Ionicons.glyphMap;

  switch (routeName) {
    case ScreenName.Home:
      iconName = focused ? 'home' : 'home-outline';
      break;
    case ScreenName.Region:
      iconName = focused ? 'map' : 'map-outline';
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
      <Tab.Screen
        name={ScreenName.Home}
        component={HomeNavigator}
        options={{ tabBarLabel: en.home }}
      />
      <Tab.Screen
        name={ScreenName.Region}
        component={RegionNavigator}
        options={{ tabBarLabel: en.region }}
      />
      <Tab.Screen
        name={ScreenName.Favorites}
        component={FavoritesNavigator}
        options={{ tabBarLabel: en.favorites }}
      />
      <Tab.Screen
        name={ScreenName.Profile}
        component={ProfileNavigator}
        options={{ tabBarLabel: en.profile }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
