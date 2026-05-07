import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importando suas telas das pastas
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import IMCScreen from './screens/IMCScreen';
import SolarScreen from './screens/SolarScreen';
import PedidosScreen from './screens/PedidosScreen';
import ConversorScreen from './screens/ConversorScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: '#121212' },
          headerTintColor: '#C5A059', // Dourado Vanessa Macedo
          headerTitleAlign: 'center'
        }}>
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Meus Projetos' }} />
        <Stack.Screen name="IMC" component={IMCScreen} options={{ title: 'Calculadora IMC' }} />
        <Stack.Screen name="Solar" component={SolarScreen} options={{ title: 'Sistema Solar' }} />
        <Stack.Screen name="Pedidos" component={PedidosScreen} options={{ title: 'App de Pedidos' }} />
        <Stack.Screen name="Conversor" component={ConversorScreen} options={{ title: 'Conversor de Moedas' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}