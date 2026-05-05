import { requestJson } from './httpClient'
import type { UserSettings } from '../types/settings'

export async function fetchSettings(): Promise<UserSettings> {
  return requestJson<UserSettings>('/api/settings/', {
    method: 'GET',
    auth: true,
  })
}

export async function updateSettings(payload: UserSettings): Promise<UserSettings> {
  return requestJson<UserSettings>('/api/settings/update/', {
    method: 'PUT',
    auth: true,
    body: payload,
  })
}
