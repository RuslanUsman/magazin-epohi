import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"
import { useAuth } from "../auth/AuthContext"

export default function HomePage() {
  const { profile, loading } = useAuth()
  const [products, setProducts] = useState([])

  useEffect(() => {
    if (!loading && profile?.selected_server_id) {
      loadProducts(profile.selected_server_id)
    }
  }, [loading, profile])

  async function loadProducts(serverId) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("server_id", serverId)

    if (error) {
      console.error(error)
      return
    }
    setProducts(data || [])
  }

  if (loading) return <p style={{ padding: 24 }}>Загрузка...</p>

  if (!profile?.selected_server_id) {
    return <p style={{ padding: 24 }}>Сначала выбери сервер в профиле.</p>
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Каталог для сервера #{profile.selected_server_id}</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 16,
          marginTop: 24,
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              padding: 16,
              background: "var(--bg-elevated)",
              borderRadius: 12,
            }}
          >
            <strong>{p.title}</strong>
            <div style={{ opacity: 0.7 }}>{p.price}₴</div>
          </div>
        ))}
      </div>
    </div>
  )
}
