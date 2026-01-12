import { supabase } from "../../lib/supabaseClient"

export default function RoleSelect({ user }) {
  async function changeRole(e) {
    const newRole = e.target.value

    await supabase
      .from("profiles")
      .update({ role: newRole })
      .eq("id", user.id)

    alert("Роль обновлена")
  }

  return (
    <select defaultValue={user.role} onChange={changeRole}>
      <option value="user">user</option>
      <option value="admin">admin</option>
      <option value="moderator">moderator</option>
    </select>
  )
}
