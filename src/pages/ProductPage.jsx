import React from 'react'
import { useParams } from 'react-router-dom'

function ProductPage() {
  const { id } = useParams()

  return <div>Страница товара #{id} (пока пусто)</div>
}

export default ProductPage
