"use client"

import { useEffect, useState } from "react"
import { supabase } from "../utils/supabase"

type User = {
  id: number
  email: string
  username: string
  created_at: string
}

export default function Page() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const handleSignIn = async () => {
    setLoading(true)
    setError("")

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .eq("password", password)
      .single()

    if (error || !data) {
      setError("Credenciales incorrectas. Verifica tu email y contraseña.")
    } else {

      localStorage.setItem("user", JSON.stringify(data))
      setUser(data)
    }
    setLoading(false)
  }

  const handleSignUp = async () => {
    setLoading(true)
    setError("")

    if (!email || !password || !username) {
      setError("Todos los campos son obligatorios")
      setLoading(false)
      return
    }

    const { data: existingUser } = await supabase.from("users").select("id").eq("email", email).single()

    if (existingUser) {
      setError("Este email ya está registrado")
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from("users")
      .insert([
        {
          email: email,
          username: username,
          password: password,
        },
      ])
      .select()
      .single()

    if (error) {
      setError("Error al registrar: " + error.message)
    } else {

      localStorage.setItem("user", JSON.stringify(data))
      setUser(data)
    }
    setLoading(false)
  }

  const handleSignOut = () => {
    localStorage.removeItem("user")
    setUser(null)
    setEmail("")
    setPassword("")
    setUsername("")
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    )
  }

  if (user) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h1 className="text-2xl font-bold text-green-500 mb-4">Task APP</h1>
            <p className="text-gray-600 mb-2">
              Bienvenido, <span className="font-semibold">{user.username}</span>
            </p>
            <p className="text-gray-500 text-sm mb-4">{user.email}</p>
            <p className="text-sm text-gray-500 mb-6">
              Esta es una app de Expo/React Native. Para ver la funcionalidad completa, ejecuta el proyecto en un
              emulador o dispositivo móvil.
            </p>
            <button
              onClick={handleSignOut}
              className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
            {isSignUp ? "Crear Cuenta" : "Iniciar Sesión"}
          </h1>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">{error}</div>
          )}

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />

            {isSignUp && (
              <input
                type="text"
                placeholder="Nombre de usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
            )}

            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />

            <button
              onClick={isSignUp ? handleSignUp : handleSignIn}
              disabled={loading}
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition disabled:opacity-50"
            >
              {loading ? "Cargando..." : isSignUp ? "Registrar" : "Iniciar Sesión"}
            </button>
          </div>

          <p
            onClick={() => {
              setIsSignUp(!isSignUp)
              setError("")
            }}
            className="mt-6 text-center text-green-500 cursor-pointer hover:underline"
          >
            {isSignUp ? "¿Ya tienes cuenta? Iniciar sesión" : "¿No tienes cuenta? Regístrate"}
          </p>
        </div>

        <p className="text-center text-gray-400 text-sm mt-4">App de Expo/React Native - Vista previa web</p>
      </div>
    </div>
  )
}
