import React from "react"

export function Panel({ title, children, style }) {
  return (
    <section
      style={{
        background: "var(--bg-elevated-soft)",
        borderRadius: "var(--radius-base)",
        padding: 16,
        border: "1px solid var(--bg-border)",
        ...style,
      }}
    >
      {title && (
        <h2
          style={{
            marginTop: 0,
            marginBottom: 12,
            fontSize: 18,
            color: "var(--accent)",
          }}
        >
          {title}
        </h2>
      )}
      {children}
    </section>
  )
}
