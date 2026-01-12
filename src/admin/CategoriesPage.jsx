import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"

export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCategories()
  }, [])

  async function loadCategories() {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("id", { ascending: true })

    if (error) {
      console.error(error)
      return
    }

    setCategories(data)
    setLoading(false)
  }

  async function addCategory() {
    if (!name.trim()) return

    const { error } = await supabase
      .from("categories")
      .insert({ name })

    if (error) {
      console.error(error)
      return
    }

    setName("")
    loadCategories()
  }

  async function deleteCategory(id) {
    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", id)

    if (error) {
      console.error(error)
      return
    }

    loadCategories()
  }

  if (loading) return <p>Загрузка...</p>

  return (
    <div style={{ padding: 24 }}>
      <h1>Категории</h1>

      <div style={{ marginBottom: 16 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Название категории"
          style={{ padding: 8, marginRight: 8 }}
        />
        <button onClick={addCategory}>Добавить</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {categories.map((cat) => (
          <div
            key={cat.id}
            style={{
              padding: 12,
              background: "var(--bg-elevated)",
              borderRadius: 8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{cat.name}</span>
            <button onClick={() => deleteCategory(cat.id)}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  )
}
