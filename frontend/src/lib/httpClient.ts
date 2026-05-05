import { getAuthToken } from './authStorage'
import { apiUrl } from './api'

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  auth?: boolean
  authToken?: string
  body?: unknown
}

type ApiError = {
  error?: string
  detail?: string
}

function buildHeaders(
  auth: boolean,
  hasBody: boolean,
  authToken?: string,
): HeadersInit {
  const headers: HeadersInit = {}
  if (hasBody) {
    headers['Content-Type'] = 'application/json'
  }
  if (auth) {
    const token = authToken ?? getAuthToken()
    if (!token) {
      throw new Error('missing_auth_token')
    }
    headers.Authorization = `Bearer ${token}`
  }
  return headers
}

export async function requestJson<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'GET', auth = false, body } = options
  const hasBody = body !== undefined
  const res = await fetch(apiUrl(path), {
    method,
    headers: buildHeaders(auth, hasBody, options.authToken),
    body: hasBody ? JSON.stringify(body) : undefined,
  })
  const data = (await res.json()) as T & ApiError
  if (!res.ok) {
    throw new Error(data.detail ?? data.error ?? `request_failed_${res.status}`)
  }
  return data
}

export async function requestNoContent(
  path: string,
  options: RequestOptions = {},
): Promise<void> {
  const { method = 'DELETE', auth = false } = options
  const res = await fetch(apiUrl(path), {
    method,
    headers: buildHeaders(auth, false, options.authToken),
  })
  if (!res.ok) {
    let message = `request_failed_${res.status}`
    try {
      const data = (await res.json()) as ApiError
      message = data.detail ?? data.error ?? message
    } catch {
      // no-op for non-JSON error bodies
    }
    throw new Error(message)
  }
}
