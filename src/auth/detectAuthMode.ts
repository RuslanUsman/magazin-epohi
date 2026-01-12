export type AuthMode = "local" | "telegram";

export function detectAuthMode(): AuthMode {
  if (typeof window !== "undefined" && (window as any).Telegram?.WebApp) {
    return "telegram";
  }
  return "local";
}
