/** Base URL for Django. Empty = same-origin `/api` (use Vite proxy in dev). */
function apiOrigin(): string {
  const raw = import.meta.env.VITE_API_URL as string | undefined
  return (raw ?? '').replace(/\/$/, '')
}

export function apiUrl(path: string): string {
  const base = apiOrigin()
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p}`
}

export type ChatRequestBody = {
  message: string
  tool: 'writer' | 'image' | 'code' | 'data' | null
  threadId?: string
}

export type ChatResponseBody = {
  reply: string
  threadId: string
}

export type ChatThreadDto = {
  id: string
  title: string
  selectedTool: string | null
  updatedAt: string
  messages: Array<{
    id: string | number
    role: 'user' | 'assistant'
    content: string
    createdAt: string
  }>
}

export async function fetchHealth(): Promise<{ status: string; service: string }> {
  const res = await fetch(apiUrl('/api/health/'))
  if (!res.ok) {
    throw new Error(`Health check failed (${res.status})`)
  }
  return res.json() as Promise<{ status: string; service: string }>
}

export async function postChat(
  body: ChatRequestBody,
): Promise<ChatResponseBody> {
  const res = await fetch(apiUrl('/api/chat/'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = (await res.json()) as {
    reply?: string
    threadId?: string
    error?: string
    detail?: string
  }
  if (!res.ok) {
    const message = data.detail ?? data.error ?? `Chat request failed (${res.status})`
    throw new Error(message)
  }
  if (!data.reply || !data.threadId) {
    throw new Error('Invalid response')
  }
  return { reply: data.reply, threadId: data.threadId }
}

export async function fetchChatThreads(): Promise<ChatThreadDto[]> {
  const res = await fetch(apiUrl('/api/chat/threads/'))
  const data = (await res.json()) as { threads?: ChatThreadDto[]; error?: string }
  if (!res.ok) {
    throw new Error(data.error ?? `Chat threads request failed (${res.status})`)
  }
  return data.threads ?? []
}
