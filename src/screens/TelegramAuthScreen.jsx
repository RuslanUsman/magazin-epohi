import { useEffect } from "react"

export default function TelegramAuthScreen({ onLogin }) {
  useEffect(() => {
    const tg = window.Telegram?.WebApp
    if (!tg) return

    tg.ready()

    const user = tg.initDataUnsafe?.user
    if (user) {
      onLogin({
        id: String(user.id),
        name: user.first_name + (user.last_name ? " " + user.last_name : "")
      })
    }
  }, [onLogin])

  return (
    <div style={{ padding: 24 }}>
      <h2>Авторизация через Telegram...</h2>
    </div>
  )
}
