import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { supabase } from "./utils/supabase"; // Asegúrate de que este archivo esté configurado
import { useAuthStore } from "./store/useAuthStore"; // Importa el store de autenticación

// Pantallas
import TaskScreen from "./app/(drawer)/(tabs)/TaskScreen"; // Pantalla de tareas (index)
import SignInScreen from "./screens/SignIn"; // Pantalla de login
import SignUpScreen from "./screens/SignUp"; // Pantalla de registro

// Crear el Stack Navigator
const Stack = createStackNavigator();

const App = () => {
  const { setUser } = useAuthStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const fetchSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        //setUser(session.user);  // Establece el usuario en el store
        setIsAuthenticated(true); // El usuario está autenticado
      } else {
        setIsAuthenticated(false); // El usuario no está autenticado
      }

      // Suscribirse a los cambios de autenticación
      const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
        if (session?.user) {
          //setUser(session.user);
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      });

      // Limpiar la suscripción cuando el componente se desmonte
      return () => {
        //authListener?.unsubscribe();
      };
    };

    fetchSession();
  }, [setUser]);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Si el usuario está autenticado, mostramos la pantalla de tareas */}
        {isAuthenticated ? (
          <Stack.Screen name="Tasks" component={TaskScreen} />
        ) : (
          <>
            {/* Si no está autenticado, mostramos el login y el registro */}
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
