"use client"

import { useState } from "react"
import { View, TextInput, Text, StyleSheet, Pressable, ActivityIndicator } from "react-native"
import { useAuthStore } from "../../store/useAuthStore"
import { useRouter } from "expo-router"

export default function SignUp() {
  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const { signUp, loading } = useAuthStore()
  const router = useRouter()

  const handleSubmit = async () => {
    try {
      await signUp(email, username, password)
      alert("Registro exitoso! Por favor inicia sesión.")
      router.replace("/(auth)/sign-in")
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert("Error al registrar: " + error.message)
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear Cuenta</Text>
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Nombre de usuario"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Pressable style={[styles.button, loading && styles.buttonDisabled]} onPress={handleSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Registrar</Text>}
      </Pressable>
      <Text onPress={() => router.push("/(auth)/sign-in")} style={styles.link}>
        ¿Ya tienes cuenta? Iniciar sesión
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 24, textAlign: "center" },
  input: { height: 50, borderColor: "#ccc", borderWidth: 1, marginBottom: 12, paddingHorizontal: 10, borderRadius: 8 },
  button: { backgroundColor: "#22c55e", padding: 15, borderRadius: 8, alignItems: "center" },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { marginTop: 16, color: "#22c55e", textAlign: "center" },
})
