import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  async function loadProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: true })

    if (error) {
      console.error(error)
      return
    }

    setProducts(data)
    setLoading(false)
  }

  async function addProduct() {
    if (!title.trim() || !price.trim()) return

    const { error } = await supabase
      .from("products")
      .insert({
        title,
        price: Number(price),
      })

    if (error) {
      console.error(error)
      return
    }

    setTitle("")
    setPrice("")
    loadProducts()
  }

  async function deleteProduct(id) {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id)

    if (error) {
      console.error(error)
      return
    }

    loadProducts()
  }

  if (loading) return <p>Загрузка...</p>

  return (
    <div style={{ padding: 24 }}>
      <h1>Товары</h1>

      <div style={{ marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название товара"
          style={{ padding: 8, marginRight: 8 }}
        />

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Цена"
          type="number"
          style={{ padding: 8, marginRight: 8 }}
        />

        <button onClick={addProduct}>Добавить</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              padding: 12,
              background: "var(--bg-elevated)",
              borderRadius: 8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>{p.title}</strong>
              <div style={{ fontSize: 12, opacity: 0.7 }}>
                Цена: {p.price}₴
              </div>
            </div>

            <button onClick={() => deleteProduct(p.id)}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  )
}
