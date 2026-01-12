import React, { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"

import { Button } from "../ui/Button"
import { Card } from "../ui/Card"
import { Input } from "../ui/Input"

export default function AdminProducts() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])

  const [selectedCategory, setSelectedCategory] = useState(null)

  // поля формы
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [priceRub, setPriceRub] = useState("")
  const [pricePoints, setPricePoints] = useState("")
  const [imageFile, setImageFile] = useState(null)

  async function loadCategories() {
    const { data } = await supabase.from("categories").select("*")
    setCategories(data || [])
    if (!selectedCategory && data?.length) {
      setSelectedCategory(data[0].id)
    }
  }

  async function loadProducts() {
    if (!selectedCategory) return
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("category_id", selectedCategory)

    setProducts(data || [])
  }

  useEffect(() => {
    loadCategories()
  }, [])

  useEffect(() => {
    loadProducts()
  }, [selectedCategory])

  async function createProduct() {
    let image_url = null

    if (imageFile) {
      const filePath = `products/${Date.now()}-${imageFile.name}`
      await supabase.storage.from("catalog").upload(filePath, imageFile)
      const { data } = supabase.storage.from("catalog").getPublicUrl(filePath)
      image_url = data.publicUrl
    }

    await supabase.from("products").insert({
      category_id: selectedCategory,
      name,
      description,
      price_rub: priceRub ? Number(priceRub) : null,
      price_points: pricePoints ? Number(pricePoints) : null,
      image_url,
    })

    setName("")
    setDescription("")
    setPriceRub("")
    setPricePoints("")
    setImageFile(null)

    loadProducts()
  }

  async function deleteProduct(id) {
    await supabase.from("products").delete().eq("id", id)
    loadProducts()
  }

  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ color: "var(--accent)" }}>Товары</h1>

      {/* Выбор категории */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ marginRight: 10 }}>Категория:</label>
        <select
          value={selectedCategory || ""}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: 8,
            background: "var(--bg-elevated)",
            color: "var(--text-main)",
            border: "1px solid var(--bg-border)",
            borderRadius: "var(--radius-small)",
          }}
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Создание товара */}
      <Card style={{ marginBottom: 20 }}>
        <h3>Создать товар</h3>

        <Input
          placeholder="Название товара"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginBottom: 12 }}
        />

        <Input
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ marginBottom: 12 }}
        />

        <Input
          placeholder="Цена в рублях"
          value={priceRub}
          onChange={(e) => setPriceRub(e.target.value)}
          style={{ marginBottom: 12 }}
        />

        <Input
          placeholder="Цена в баллах"
          value={pricePoints}
          onChange={(e) => setPricePoints(e.target.value)}
          style={{ marginBottom: 12 }}
        />

        <input
          type="file"
          onChange={(e) => setImageFile(e.target.files[0])}
          style={{ marginBottom: 12 }}
        />

        <Button variant="primary" onClick={createProduct}>
          Создать товар
        </Button>
      </Card>

      {/* Список товаров */}
      <div
        style={{
          display: "grid",
          gap: 16,
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}
      >
        {products.map((p) => (
          <Card key={p.id}>
            {p.image_url && (
              <img
                src={p.image_url}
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

            <h3 style={{ margin: 0 }}>{p.name}</h3>
            <p style={{ opacity: 0.7 }}>{p.description}</p>

            <p style={{ marginTop: 8, fontWeight: 600 }}>
              {p.price_rub && (
                <span style={{ color: "var(--accent)" }}>{p.price_rub} ₽</span>
              )}
              {p.price_points && (
                <span style={{ color: "#4ec9b0" }}>
                  {p.price_points} баллов
                </span>
              )}
            </p>

            <Button
              variant="danger"
              fullWidth
              style={{ marginTop: 12 }}
              onClick={() => deleteProduct(p.id)}
            >
              Удалить
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
