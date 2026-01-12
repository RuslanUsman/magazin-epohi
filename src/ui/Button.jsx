import React from "react"

export function Button({ variant = "primary", fullWidth, children, style, ...rest }) {
  const baseStyle = {
    padding: "10px 16px",
    borderRadius: "var(--radius-small)",
    border: "1px solid transparent",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: fullWidth ? "100%" : undefined,
  }

  let variantStyle = {}

  switch (variant) {
    case "primary":
      variantStyle = {
        backgroundColor: "var(--accent)",
        color: "#000",
        boxShadow: "0 0 12px var(--accent-soft)",
      }
      break
    case "secondary":
      variantStyle = {
        backgroundColor: "var(--bg-elevated)",
        borderColor: "var(--bg-border)",
        color: "var(--text-main)",
      }
      break
    case "danger":
      variantStyle = {
        backgroundColor: "var(--danger)",
        color: "#fff",
      }
      break
    case "ghost":
      variantStyle = {
        backgroundColor: "transparent",
        borderColor: "var(--bg-border)",
        color: "var(--text-main)",
      }
      break
  }

  return (
    <button
      {...rest}
      style={{
        ...baseStyle,
        ...variantStyle,
        ...style,
      }}
    >
      {children}
    </button>
  )
}
