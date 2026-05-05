import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { fetchCurrentUser, login, register } from '../lib/authApi'
import { clearAuthToken, getAuthToken, setAuthToken } from '../lib/authStorage'
import type { AuthUser, LoginPayload, RegisterPayload } from '../types/auth'

type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  signIn: (payload: LoginPayload) => Promise<void>
  signUp: (payload: RegisterPayload) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const token = getAuthToken()
    if (!token) {
      setIsLoading(false)
      return
    }

    fetchCurrentUser(token)
      .then((nextUser) => {
        setUser(nextUser)
      })
      .catch(() => {
        clearAuthToken()
        setUser(null)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  const signIn = async (payload: LoginPayload) => {
    setError(null)
    const response = await login(payload)
    setAuthToken(response.accessToken)
    setUser(response.user)
  }

  const signUp = async (payload: RegisterPayload) => {
    setError(null)
    const response = await register(payload)
    setAuthToken(response.accessToken)
    setUser(response.user)
  }

  const signOut = () => {
    clearAuthToken()
    setUser(null)
    setError(null)
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      error,
      signIn: async (payload) => {
        try {
          await signIn(payload)
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Login failed'
          setError(message)
          throw err
        }
      },
      signUp: async (payload) => {
        try {
          await signUp(payload)
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Registration failed'
          setError(message)
          throw err
        }
      },
      signOut,
    }),
    [error, isLoading, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
