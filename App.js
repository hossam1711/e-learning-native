import React from 'react';
import { LogBox } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import AuthStack from './src/navigation/AuthStack';

// اخفاء الـ warnings
LogBox.ignoreLogs([
  'Animated: `useNativeDriver`',
  'RCTAnimation',
  'props.pointerEvents',
  'shadow*',
]);

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <AuthStack />
        <StatusBar style="auto" />
      </NavigationContainer>
    </PaperProvider>
  );
}