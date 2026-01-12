import { createContext, useContext, useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"
import { getTelegramUser } from "../lib/telegram"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    init()
  }, [])

  async function init() {
    const tgUser = getTelegramUser()

    if (!tgUser) {
      console.warn("Telegram WebApp user not found")
      setLoading(false)
      return
    }

    // создаём/обновляем профиль в Supabase
    const { error } = await supabase.from("profiles").upsert(
      {
        telegram_id: tgUser.id,
        username: tgUser.username,
        first_name: tgUser.first_name,
        photo_url: tgUser.photo_url,
        avatar_url: tgUser.photo_url,
      },
      { onConflict: "telegram_id" }
    )

    if (error) {
      console.error("Ошибка upsert профиля:", error)
      setLoading(false)
      return
    }

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("telegram_id", tgUser.id)
      .single()

    setProfile(data)
    setLoading(false)
  }

  return (
    <AuthContext.Provider value={{ profile, setProfile, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
