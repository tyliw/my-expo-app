import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import DashboardScreen from 'screens/DashboardScreen';
import { ControlScreen, HistoryScreen, SettingsScreen } from 'screens/MockScreens';
import { SafeAreaView } from 'react-native';
import './global.css';
import { FarmProvider } from 'contexts/FarmContext';

// Import หน้าจอ

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    // <SafeAreaProvider>
    <SafeAreaView className="relative flex-1 bg-white">
      <FarmProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarActiveTintColor: '#059669',
              tabBarInactiveTintColor: '#94a3b8',
              tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
              tabBarStyle: {
                height: 54,
                paddingBottom: 10,
                paddingTop: 10,
                backgroundColor: '#fff',
                borderTopWidth: 0,
                elevation: 10,
                shadowColor: '#000',
              },
              tabBarIcon: ({ focused, color }) => {
                let iconName: any;
                if (route.name === 'Home')
                  iconName = focused ? 'home-variant' : 'home-variant-outline';
                else if (route.name === 'Controls')
                  iconName = focused ? 'gamepad-circle' : 'gamepad-circle-outline';
                else if (route.name === 'History')
                  iconName = focused ? 'chart-timeline-variant' : 'chart-timeline-variant-shimmer';
                else if (route.name === 'Settings') iconName = focused ? 'cog' : 'cog-outline';
                return <MaterialCommunityIcons name={iconName} size={28} color={color} />;
              },
            })}>
            <Tab.Screen
              name="Home"
              component={DashboardScreen}
              options={{ tabBarLabel: 'ภาพรวม' }}
            />
            <Tab.Screen
              name="Controls"
              component={ControlScreen}
              options={{ tabBarLabel: 'สั่งงาน' }}
            />
            <Tab.Screen
              name="History"
              component={HistoryScreen}
              options={{ tabBarLabel: 'ประวัติ' }}
            />
            <Tab.Screen
              name="Settings"
              component={SettingsScreen}
              options={{ tabBarLabel: 'ตั้งค่า' }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </FarmProvider>
    </SafeAreaView>
    // </SafeAreaProvider>
  );
}
