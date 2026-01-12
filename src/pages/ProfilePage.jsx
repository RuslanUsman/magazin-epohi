import { useAuth } from "../auth/AuthContext"
import CreateProfilePage from "./CreateProfilePage"

export default function ProfilePage() {
  const { profile, loading, setProfile } = useAuth()

  if (loading) return <p style={{ padding: 24 }}>Загрузка профиля...</p>

  if (!profile) {
    return <p style={{ padding: 24 }}>Профиль не найден. Открой через Telegram WebApp.</p>
  }

  // если профиль не заполнен до конца (нет сервера и имени) → форма
  if (!profile.username || !profile.selected_server_id) {
    return (
      <CreateProfilePage
        profile={profile}
        onComplete={(updated) => setProfile(updated)}
      />
    )
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Профиль</h1>

      {profile.avatar_url && (
        <img
          src={profile.avatar_url}
          alt="avatar"
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            marginBottom: 16,
          }}
        />
      )}

      <p><strong>Имя:</strong> {profile.username}</p>
      <p><strong>Сервер ID:</strong> {profile.selected_server_id}</p>
      <p><strong>VIP:</strong> {profile.vip ? "Да" : "Нет"}</p>
      <p><strong>Баллы:</strong> {profile.bonus_points}</p>
    </div>
  )
}
