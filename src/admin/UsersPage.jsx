import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"
import UserRow from "./components/UserRow"

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUsers()
  }, [])

  async function loadUsers() {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error(error)
      return
    }

    setUsers(data)
    setLoading(false)
  }

  if (loading) return <p>Загрузка...</p>

  return (
    <div style={{ padding: 24 }}>
      <h1>Пользователи</h1>

      {users.map((u) => (
        <UserRow key={u.id} user={u} />
      ))}
    </div>
  )
}
