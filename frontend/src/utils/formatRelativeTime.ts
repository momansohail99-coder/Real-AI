/** Compact relative labels when you already know minutes ago */
export function formatRelativeTime(minutesAgo: number): string {
  if (minutesAgo < 1) return 'just now'
  if (minutesAgo < 60) return `${minutesAgo}m ago`
  const h = Math.floor(minutesAgo / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

/** Relative label from a past timestamp (ms) */
export function formatRelativeFromMs(whenMs: number): string {
  const diffMs = Date.now() - whenMs
  if (diffMs < 60_000) return 'just now'
  const minutes = Math.floor(diffMs / 60_000)
  return formatRelativeTime(minutes)
}
