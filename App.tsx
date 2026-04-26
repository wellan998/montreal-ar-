import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import MapScreen from './src/screens/MapScreen';
import ARScreen from './src/screens/ARScreen';
import AdminScreen from './src/screens/AdminScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Map">
        <Stack.Screen
          name="Map"
          component={MapScreen}
          options={{title: 'Montréal AR'}}
        />
        <Stack.Screen
          name="AR"
          component={ARScreen}
          options={{title: 'Vue AR'}}
        />
        <Stack.Screen
          name="Admin"
          component={AdminScreen}
          options={{title: 'Admin'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}