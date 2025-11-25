"use client"

import { useState } from "react"
import { View, TextInput, Button, Text, StyleSheet } from "react-native"
import { useAuthStore } from "../store/useAuthStore" 
import type { NavigationProp } from "@react-navigation/native" 

type SignUpProps = {
  navigation: NavigationProp<any> 
}

const SignUp = ({ navigation }: SignUpProps) => {
  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const { signUp, loading } = useAuthStore()

  const handleSubmit = async () => {
    if (!email || !username || !password) {
      alert("Por favor completa todos los campos")
      return
    }

    try {
      await signUp(email, username, password)
      alert("Registro exitoso!")
      navigation.navigate("SignIn") 
    } catch (error: unknown) {
      console.log("[v0] Error en registro:", error)
      if (error instanceof Error) {
        alert("Error al registrar: " + error.message)
      } else {
        alert("Error desconocido al registrar")
      }
    }
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Correo electrónico" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Nombre de usuario" value={username} onChangeText={setUsername} />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title={loading ? "Cargando..." : "Registrar"} onPress={handleSubmit} />
      <Text onPress={() => navigation.navigate("SignIn")} style={styles.link}>
        ¿Ya tienes cuenta? Iniciar sesión
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16 },
  input: { height: 50, borderColor: "#ccc", borderWidth: 1, marginBottom: 12, paddingHorizontal: 10 },
  link: { marginTop: 10, color: "blue" },
})

export default SignUp
