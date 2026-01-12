import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderBottom: '1px solid #ddd',
      }}
    >
      <div style={{ fontWeight: 'bold', fontSize: '18px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          Магазин эпохи
        </Link>
      </div>

      <nav style={{ display: 'flex', gap: '12px', fontSize: '14px' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>Каталог</Link>
        <Link to="/cart" style={{ textDecoration: 'none' }}>Корзина</Link>
        <Link to="/orders" style={{ textDecoration: 'none' }}>Заказы</Link>
        <Link to="/servers" style={{ textDecoration: 'none' }}>Сервер</Link>
        <Link to="/chat" style={{ textDecoration: 'none' }}>Чат</Link>
        <Link to="/profile" style={{ textDecoration: 'none' }}>Профиль</Link>
        <Link to="/admin" style={{ textDecoration: 'none' }}>Админ</Link>
      </nav>
    </header>
  )
}

export default Header
