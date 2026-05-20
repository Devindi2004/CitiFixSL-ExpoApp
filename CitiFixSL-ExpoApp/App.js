import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import ReportIssueScreen from './screens/ReportIssueScreen';
import MyReportsScreen from './screens/MyReportsScreen';
import CommunityAlertsScreen from './screens/CommunityAlertsScreen';
import ProfileScreen from './screens/ProfileScreen';
import { getOnboardingComplete, setOnboardingComplete } from './utils/storage';

const Tab = createBottomTabNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#07111f',
    card: '#0d1b2e',
    text: '#f8fafc',
    border: 'transparent',
    primary: '#fbbf24',
  },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: '#0b1728',
          borderTopColor: 'rgba(255,255,255,0.08)',
          borderTopWidth: 1,
          height: 72,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
        tabBarActiveTintColor: '#fbbf24',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Home: focused ? 'home' : 'home-outline',
            Report: focused ? 'add-circle' : 'add-circle-outline',
            Reports: focused ? 'albums' : 'albums-outline',
            Alerts: focused ? 'megaphone' : 'megaphone-outline',
            Profile: focused ? 'person-circle' : 'person-circle-outline',
          };

          return <Ionicons name={icons[route.name]} size={size + 2} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="Report" component={ReportIssueScreen} options={{ title: 'Report' }} />
      <Tab.Screen name="Reports" component={MyReportsScreen} options={{ title: 'Mine' }} />
      <Tab.Screen name="Alerts" component={CommunityAlertsScreen} options={{ title: 'Alerts' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function hydrate() {
      const complete = await getOnboardingComplete();
      if (mounted) {
        setOnboarded(complete);
        setLoading(false);
      }
    }

    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  const handleStart = async () => {
    await setOnboardingComplete();
    setOnboarded(true);
  };

  if (loading) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#07111f' }}>
          <ActivityIndicator size="large" color="#fbbf24" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={theme}>
        {onboarded ? <MainTabs /> : <OnboardingScreen onStart={handleStart} />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
