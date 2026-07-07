import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importando as telas
import Home from "../screens/Home";
import Corredores from "../screens/Corredores";
import Historico from "../screens/Historico";

// Cria o navegador
const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1976D2",
        },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="Home"
        component={Home}
        options={{
          title: "Home",
        }}
      />

      <Stack.Screen
        name="Corredores"
        component={Corredores}
        options={{
          title: "Corredores de ônibus",
        }}
      />

      <Stack.Screen
        name="Historico"
        component={Historico}
        options={{
          title: "Histórico",
        }}
      />
    </Stack.Navigator>
  );
}