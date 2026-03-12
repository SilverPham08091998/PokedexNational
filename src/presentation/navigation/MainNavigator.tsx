// Navigation - Main Bottom Tab Navigator
import React, { useCallback } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList, RootStackParamList } from './types';
import { ScreenName } from './screenName';
import HomeNavigator from './HomeNavigator';
import RegionNavigator from './RegionNavigator';
import FavoritesNavigator from './FavoritesNavigator';
import ProfileNavigator from './ProfileNavigator';
import { Colors } from '@commons';
import { useAppSelector } from '@lib/hooks';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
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
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  /** Intercept tab press — if the tab requires auth, open Auth modal instead */
  const authGuardListener = useCallback(
    (e: { preventDefault: () => void }) => {
      if (!isAuthenticated) {
        e.preventDefault();
        rootNavigation.navigate(ScreenName.Auth);
      }
    },
    [isAuthenticated, rootNavigation],
  );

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
        listeners={{ tabPress: authGuardListener }}
      />
      <Tab.Screen
        name={ScreenName.Profile}
        component={ProfileNavigator}
        options={{ tabBarLabel: en.profile }}
        listeners={{ tabPress: authGuardListener }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
