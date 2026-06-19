'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import type { User } from '@/types'

interface AuthCtx {
  user: User | null
  login: (u: User) => void
  logout: () => void
}

const AuthContext = createContext<AuthCtx>({ user: null, login: () => {}, logout: () => {} })
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const login = (u: User) => setUser(u)
  const logout = () => setUser(null)
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
