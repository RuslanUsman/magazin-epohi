import { Navigate } from "react-router-dom"
import { useAuth } from "./AuthContext.jsx"

export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/" replace />
  }

  if (role === "admin" && user.role !== "admin") {
    return <Navigate to="/" replace />
  }

  return children
}
