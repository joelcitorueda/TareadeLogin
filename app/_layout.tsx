"use client"

import { Slot, useRouter, useSegments } from "expo-router"
import "../global.css"
import { useEffect } from "react"
import { View, ActivityIndicator } from "react-native"
import { useAuthStore } from "../store/useAuthStore"

export default function RootLayout() {
  const { user, loading } = useAuthStore()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (loading) return

    const inAuthGroup = segments[0] === "(auth)"

    if (!user && !inAuthGroup) {
      
      router.replace("/(auth)/sign-in")
    } else if (user && inAuthGroup) {

      router.replace("/(drawer)/(tabs)")
    }
  }, [user, segments, loading])

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    )
  }

  return <Slot />
}
