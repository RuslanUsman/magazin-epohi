export function detectAuthMode() {
  // Если Telegram WebApp доступен — используем Telegram
  if (typeof window !== "undefined" && window.Telegram?.WebApp) {
    return "telegram"
  }

  // Иначе — локальный режим
  return "local"
}
