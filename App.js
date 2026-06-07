import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Componentes Raíz
import Login from './Login';
import Registrarse from './Registrarse';
import TipoUsuario from './TipoUsuario';

import RegistrarseCliente from './Cliente/RegistrarseCliente';
import RegistrarseTrabajador from './Trabajador/RegistrarseTrabajdor';

import BuscadorTrabajador from './Trabajador/BuscadorTrabajador'
import BuscadorCliente from './Cliente/BuscadorCliente'

import VerTrabajosRealizados from  './Trabajador/VerTrabajosRealizados';
import detalleTrabajoRealizado from  './Trabajador/detalleTrabajoRealizado';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={VerTrabajosRealizados} />
        <Stack.Screen name="TipoUsuario" component={TipoUsuario} />
        <Stack.Screen name="Registrarse" component={Registrarse} />
        <Stack.Screen name="RegistrarseCliente" component={RegistrarseCliente} />
        <Stack.Screen name="RegistrarseTrabajador" component={RegistrarseTrabajador} />
        <Stack.Screen name="BuscadorTrabajador" component={BuscadorTrabajador} />
        <Stack.Screen name="BuscadorCliente" component={BuscadorCliente} />
       
      </Stack.Navigator>
    </NavigationContainer>
  );
}