import React from "react"

export function Input(props) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "10px 12px",
        borderRadius: "var(--radius-small)",
        border: "1px solid var(--bg-border)",
        background: "var(--bg-elevated-soft)",
        color: "var(--text-main)",
        fontSize: 14,
        outline: "none",
        ...props.style,
      }}
    />
  )
}
