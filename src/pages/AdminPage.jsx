import { Link } from "react-router-dom"

export default function AdminPage() {
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 24 }}>Админ‑панель</h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          maxWidth: 300,
        }}
      >
        <Link to="/admin/users">👤 Пользователи</Link>
        <Link to="/admin/products">📦 Товары</Link>
        <Link to="/admin/categories">🗂 Категории</Link>
      </div>
    </div>
  )
}
