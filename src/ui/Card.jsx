import React from "react"

export function Card({ children, style }) {
  return (
    <div
      style={{
        background: "var(--bg-elevated)",
        borderRadius: "var(--radius-base)",
        padding: 16,
        border: "1px solid var(--bg-border)",
        boxShadow: "var(--shadow-soft)",
        ...style,
      }}
    >
      {children}
    </div>
  )
}
