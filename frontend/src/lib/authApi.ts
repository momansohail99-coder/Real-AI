import { requestJson } from './httpClient'
import type {
  AuthUser,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from '../types/auth'

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const data = await requestJson<LoginResponse>('/api/auth/login/', {
    method: 'POST',
    body: payload,
  })
  return {
    accessToken: data.accessToken,
    user: data.user,
  }
}

export async function register(payload: RegisterPayload): Promise<LoginResponse> {
  const data = await requestJson<LoginResponse>('/api/auth/register/', {
    method: 'POST',
    body: payload,
  })
  return {
    accessToken: data.accessToken,
    user: data.user,
  }
}

export async function fetchCurrentUser(token: string): Promise<AuthUser> {
  const data = await requestJson<AuthUser>('/api/auth/me/', {
    method: 'GET',
    auth: true,
    authToken: token,
  })
  return {
    id: data.id,
    name: data.name,
    email: data.email,
  }
}
