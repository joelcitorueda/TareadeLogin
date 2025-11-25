import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { useAuthStore } from "../store/useAuthStore"; 
import { NavigationProp } from "@react-navigation/native"; 

type SignInProps = {
  navigation: NavigationProp<any>; 
};

const SignIn = ({ navigation }: SignInProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signIn, loading } = useAuthStore();

  const handleSubmit = async () => {
    try {
      await signIn(email, password);
      alert("Inicio de sesión exitoso!");
      navigation.navigate("TaskScreen");
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert("Error al iniciar sesión: " + error.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title={loading ? "Cargando..." : "Iniciar sesión"} onPress={handleSubmit} />
      <Text onPress={() => navigation.navigate("SignUp")} style={styles.link}>
        ¿No tienes cuenta? Regístrate
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16 },
  input: { height: 50, borderColor: "#ccc", borderWidth: 1, marginBottom: 12, paddingHorizontal: 10 },
  link: { marginTop: 10, color: "blue" },
});

export default SignIn;
