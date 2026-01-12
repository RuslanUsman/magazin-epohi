import { useState, useEffect } from "react"
import { supabase } from "../lib/supabaseClient"

export default function CreateProfilePage({ profile, onComplete }) {
  const [name, setName] = useState(profile?.username || "")
  const [avatar, setAvatar] = useState(profile?.avatar_url || "")
  const [servers, setServers] = useState([])
  const [serverId, setServerId] = useState(profile?.selected_server_id || "")

  useEffect(() => {
    loadServers()
  }, [])

  async function loadServers() {
    const { data, error } = await supabase.from("servers").select("*")
    if (error) console.error(error)
    setServers(data || [])
  }

  async function saveProfile() {
    const { error } = await supabase
      .from("profiles")
      .update({
        username: name,
        avatar_url: avatar,
        selected_server_id: serverId,
      })
      .eq("telegram_id", profile.telegram_id)

    if (error) {
      console.error("Ошибка обновления профиля:", error)
      return
    }

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("telegram_id", profile.telegram_id)
      .single()

    onComplete?.(data)
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Создание профиля</h1>

      <input
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="URL аватарки"
        value={avatar}
        onChange={(e) => setAvatar(e.target.value)}
      />

      <h3>Выберите сервер</h3>
      <select
        value={serverId || ""}
        onChange={(e) => setServerId(e.target.value)}
      >
        <option value="">Выберите...</option>
        {servers.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <button onClick={saveProfile} style={{ marginTop: 16 }}>
        Сохранить
      </button>
    </div>
  )
}
