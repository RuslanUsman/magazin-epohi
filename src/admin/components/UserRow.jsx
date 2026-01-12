import { Link } from "react-router-dom"
import RoleSelect from "./RoleSelect"

export default function UserRow({ user }) {
  return (
    <div
      style={{
        padding: 12,
        marginBottom: 8,
        background: "var(--bg-elevated)",
        borderRadius: 8,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <strong>{user.username || "Без имени"}</strong>
        <div style={{ fontSize: 12, opacity: 0.7 }}>{user.id}</div>
      </div>

      <RoleSelect user={user} />

      <Link to={`/admin/users/${user.id}`}>Открыть</Link>
    </div>
  )
}
