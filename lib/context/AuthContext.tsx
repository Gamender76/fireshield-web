'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { User } from '@/types'
import { DEMO_ACCOUNTS } from '@/lib/data/mockData'

interface AuthCtx {
  user: User | null
  login: (u: User) => void
  logout: () => void
  loginWithCredentials: (email: string, password: string) => User | null
}

const AuthContext = createContext<AuthCtx>({
  user: null, login: () => {}, logout: () => {},
  loginWithCredentials: () => null,
})
export const useAuth = () => useContext(AuthContext)

const STORAGE_KEY = 'fireshield_user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setUser(JSON.parse(stored))
    } catch { /* ignore */ }
    setHydrated(true)
  }, [])

  const login = (u: User) => {
    setUser(u)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(u)) } catch { /* ignore */ }
  }

  const logout = () => {
    setUser(null)
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
  }

  const loginWithCredentials = (email: string, password: string): User | null => {
    if (password !== 'Password@123') return null
    const found = DEMO_ACCOUNTS.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    )
    if (found) { login(found); return found }
    return null
  }

  if (!hydrated) return null

  return (
    <AuthContext.Provider value={{ user, login, logout, loginWithCredentials }}>
      {children}
    </AuthContext.Provider>
  )
}
