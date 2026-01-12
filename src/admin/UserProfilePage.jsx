import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"

export default function UserProfilePage() {
  const { id } = useParams()
  const [user, setUser] = useState(null)

  useEffect(() => {
    loadUser()
  }, [])

  async function loadUser() {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single()

    setUser(data)
  }

  if (!user) return <p>Загрузка...</p>

  return (
    <div style={{ padding: 24 }}>
      <h1>Профиль пользователя</h1>

      <p>ID: {user.id}</p>
      <p>Имя: {user.username}</p>
      <p>Роль: {user.role}</p>
      <p>Telegram ID: {user.telegram_id}</p>
      <p>VIP: {user.vip ? "Да" : "Нет"}</p>
      <p>Баллы: {user.bonus_points}</p>
    </div>
  )
}
