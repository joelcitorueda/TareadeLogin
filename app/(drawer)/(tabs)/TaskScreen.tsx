import React, { useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet, Alert } from "react-native";
import { NavigationProp } from "@react-navigation/native"; // Importamos el tipo para la navegación
import { useAuthStore } from "../../../store/useAuthStore"; // Importamos el store para manejar la autenticación
import { useTaskStore } from "../../../store/useTaskStore";

type TaskScreenProps = {
  navigation: NavigationProp<any>; // Especificamos el tipo de navigation
};

const TaskScreen = ({ navigation }: TaskScreenProps) => {
  const { user, signOut } = useAuthStore();
  const { tasks, loadTask } = useTaskStore(); // Accedemos a las tareas desde el store

  useEffect(() => {
    if (!user) {
      navigation.navigate("SignIn"); // Redirige a SignIn si no está autenticado
    } else {
      loadTask(); // Carga las tareas si el usuario está autenticado
    }
  }, [user, navigation]);

  if (!user) return null; // Si no hay usuario, no renderizamos nada

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tareas</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id ? item.id.toString() : '0'} // Para manejar el caso de undefined
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text>{item.text}</Text>
            <Button title="Marcar como Hecha" onPress={() => Alert.alert("Tarea marcada como completada")} />
          </View>
        )}
      />
      <Button title="Cerrar sesión" onPress={signOut} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
    backgroundColor: "#f7f7f7",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  taskItem: {
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
});

export default TaskScreen;
