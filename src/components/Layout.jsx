import React from "react"
import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"
import { Button } from "../ui/Button"

export default function Layout({ children }) {
  const { user, logout, mode } = useAuth()
  const location = useLocation()

  const navItems = [
    { to: "/", label: "Каталог" },
    { to: "/cart", label: "Корзина" },
    { to: "/orders", label: "Заказы" },
    { to: "/servers", label: "Сервер" },
    { to: "/chat", label: "Чат" },
    { to: "/profile", label: "Профиль" },
    { to: "/admin", label: "Админ" },
  ]

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-main)",
        color: "var(--text-main)",
        padding: "0 16px",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Шапка */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 0",
            borderBottom: "1px solid var(--bg-border)",
            gap: 16,
          }}
        >
          {/* Лого */}
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "var(--accent)",
              whiteSpace: "nowrap",
            }}
          >
          
          </div>

          {/* Навигация */}
          <nav
            style={{
              display: "flex",
              gap: 16,
              fontSize: 15,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {navItems.map((item) => {
              const isActive = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{
                    paddingBottom: 2,
                    color: isActive ? "var(--accent)" : "var(--text-main)",
                    opacity: isActive ? 1 : 0.8,
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Пользователь */}
          <div style={{ textAlign: "right", minWidth: 140 }}>
            <div
              style={{
                fontWeight: 600,
                fontSize: 14,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.name}
            </div>
            <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 4 }}>
              режим: {mode}
            </div>

            <Button
              variant="secondary"
              style={{
                paddingInline: 10,
                paddingBlock: 6,
                fontSize: 12,
              }}
              onClick={logout}
            >
              Выйти
            </Button>
          </div>
        </header>

        {/* Контент */}
        <main style={{ paddingTop: 20 }}>{children}</main>

        {/* Футер */}
        <footer
          style={{
            marginTop: 40,
            paddingTop: 20,
            borderTop: "1px solid var(--bg-border)",
            textAlign: "center",
            opacity: 0.6,
            fontSize: 13,
          }}
        >
          Магазин эпохи © 2026
        </footer>
      </div>
    </div>
  )
}
