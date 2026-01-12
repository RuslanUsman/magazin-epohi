import React, { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"

import { Button } from "../ui/Button"
import { Card } from "../ui/Card"
import { Input } from "../ui/Input"

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState("")
  const [imageFile, setImageFile] = useState(null)

  async function loadCategories() {
    const { data } = await supabase.from("categories").select("*")
    setCategories(data || [])
  }

  useEffect(() => {
    loadCategories()
  }, [])

  async function createCategory() {
    let image_url = null

    if (imageFile) {
      const filePath = `categories/${Date.now()}-${imageFile.name}`
      await supabase.storage.from("catalog").upload(filePath, imageFile)
      const { data } = supabase.storage.from("catalog").getPublicUrl(filePath)
      image_url = data.publicUrl
    }

    await supabase.from("categories").insert({
      name,
      image_url,
    })

    setName("")
    setImageFile(null)
    loadCategories()
  }

  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ color: "var(--accent)" }}>Категории</h1>

      <Card style={{ marginBottom: 20 }}>
        <h3>Создать категорию</h3>

        <Input
          placeholder="Название категории"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginBottom: 12 }}
        />

        <input
          type="file"
          onChange={(e) => setImageFile(e.target.files[0])}
          style={{ marginBottom: 12 }}
        />

        <Button variant="primary" onClick={createCategory}>
          Создать
        </Button>
      </Card>

      <div
        style={{
          display: "grid",
          gap: 16,
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}
      >
        {categories.map((cat) => (
          <Card key={cat.id}>
            {cat.image_url && (
              <img
                src={cat.image_url}
                alt=""
                style={{
                  width: "100%",
                  height: 120,
                  objectFit: "cover",
                  borderRadius: "var(--radius-small)",
                  marginBottom: 12,
                }}
              />
            )}

            <h3 style={{ margin: 0 }}>{cat.name}</h3>
          </Card>
        ))}
      </div>
    </div>
  )
}
