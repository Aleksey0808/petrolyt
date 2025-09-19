import { View, Image, StyleSheet, StatusBar, AppState, Linking } from "react-native";
import React, { useEffect } from "react";
import { navigationRef, replace } from './navigationRef';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FinanceProvider from './src/context/FinanceProvider';
import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import DetailedScreen from './src/screens/DetailedScreen';
import InvestmentsScreen from './src/screens/InvestmentsScreen';
import InvestmentsDetailedScreen from './src/screens/InvestmentsDetailedScreen';
import InflationCalculatorScreen from './src/screens/InflationCalculatorScreen';
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { Ionicons } from '@expo/vector-icons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Investments') {
            iconName = focused ? 'bar-chart' : 'bar-chart-outline'; 
          } else if (route.name === 'InflationCalculator') {
            iconName = focused ? 'calculator' : 'calculator-outline'; 
          }  

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#15c15c',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#121212',
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Investments" component={InvestmentsScreen} options={{ headerShown: false }} />
      <Tab.Screen name="InflationCalculator" component={InflationCalculatorScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <FinanceProvider>
      <NavigationContainer ref={navigationRef}>
          <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="Category" component={CategoryScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Detailed" component={DetailedScreen} options={{ headerShown: false }} />
          <Stack.Screen name="InvestmentsDetailed" component={InvestmentsDetailedScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      </FinanceProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
});
