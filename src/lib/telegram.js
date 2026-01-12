export function getTelegramUser() {
  if (!window.Telegram || !window.Telegram.WebApp) return null
  const tg = window.Telegram.WebApp
  return tg.initDataUnsafe?.user || null
}
