
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import CreateReservationScreen from './src/screens/CreateReservationScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import { initDatabase } from './src/db';

const Stack = createNativeStackNavigator();

export default function App() {
  React.useEffect(() => {
    initDatabase();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Reservas' }} />
        <Stack.Screen name="Create" component={CreateReservationScreen} options={{ title: 'Nova Reserva' }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Detalhes da Reserva' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
