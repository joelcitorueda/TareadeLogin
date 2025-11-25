import { create } from "zustand"
import { supabase } from "../utils/supabase"
import type { User } from "../types/user"

// Definir los tipos correctos para el store
type AuthStore = {
  user: User | null
  loading: boolean
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  signUp: (email: string, username: string, password: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

// Crear el store de autenticación
export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: false,
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),

  signUp: async (email: string, username: string, password: string) => {
    set({ loading: true })
    try {
      const { data: existingUser, error: checkError } = await supabase
        .from("users")
        .select("id")
        .eq("email", email)
        .maybeSingle()

      // Solo lanzar error si hay un error real de la base de datos, no si simplemente no encontró usuario
      if (checkError && checkError.code !== "PGRST116") {
        throw new Error("Error al verificar el correo: " + checkError.message)
      }

      if (existingUser) {
        throw new Error("El correo electrónico ya está registrado")
      }

      // Insertar nuevo usuario en la tabla 'users'
      const { data, error } = await supabase
        .from("users")
        .insert([
          {
            email,
            username,
            password, // Nota: En producción deberías hashear la contraseña
          },
        ])
        .select()
        .single()

      if (error) {
        console.log("[v0] Error en insert:", error)
        throw new Error(error.message)
      }

      if (!data) {
        throw new Error("No se pudo crear el usuario")
      }

      console.log("[v0] Usuario creado exitosamente:", data)
      set({ loading: false })
    } catch (err) {
      set({ loading: false })
      throw err
    }
  },

  signIn: async (email: string, password: string) => {
    set({ loading: true })
    try {
      // Buscar usuario por email y password en la tabla 'users'
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .eq("password", password)
        .single()

      if (error || !data) {
        throw new Error("Credenciales inválidas")
      }

      // Crear objeto User con los datos de la tabla
      const user: User = {
        id: data.id.toString(),
        email: data.email,
        username: data.username,
        createdAt: data.created_at,
        updatedAt: data.created_at,
      }

      set({ user, loading: false })
    } catch (err) {
      set({ loading: false })
      throw err
    }
  },

  signOut: async () => {
    set({ user: null, loading: false })
  },
}))
