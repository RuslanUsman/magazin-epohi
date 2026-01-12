import { useState } from "react"
import { Input } from "../ui/Input"
import { Button } from "../ui/Button"
import { Card } from "../ui/Card"
import { supabase } from "../lib/supabaseClient"

export default function LocalAuthScreen({ onLogin, onAdminLogin }) {
  const [name, setName] = useState("Тестовый пользователь")

  async function loginSupabaseAdmin() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: "admin@example.com",   // ← твой email в Supabase
      password: "12345678"          // ← твой пароль
    })

    console.log("Supabase login data:", data)
    console.log("Supabase login error:", error)

    if (error) {
      alert("Ошибка входа: " + error.message)
      return
    }

    // Если вход успешный — AuthContext сам поймает событие onAuthStateChange
    // и установит пользователя. Здесь ничего делать не нужно.
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg-main)",
        padding: 16,
      }}
    >
      <Card
        style={{
          maxWidth: 360,
          width: "100%",
          background:
            "linear-gradient(145deg, var(--bg-elevated-soft), var(--bg-elevated))",
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: 8 }}>Локальный вход</h2>

        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Имя пользователя"
        />

        <Button
          variant="primary"
          fullWidth
          style={{ marginTop: 16 }}
          onClick={() =>
            onLogin({
              id: "test",
              name,
              role: "user",
            })
          }
        >
          Войти как пользователь
        </Button>

        <Button
          variant="secondary"
          fullWidth
          style={{ marginTop: 12 }}
          onClick={onAdminLogin}
        >
          Войти как админ (локальный)
        </Button>

        <Button
          variant="secondary"
          fullWidth
          style={{ marginTop: 12 }}
          onClick={loginSupabaseAdmin}
        >
          Войти как админ (Supabase)
        </Button>
      </Card>
    </div>
  )
}
