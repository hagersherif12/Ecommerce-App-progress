import { createContext, useContext, useMemo, useState } from 'react'
import { clearAuth, getAuth, setAuth } from './authStorage'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const initial = getAuth()
  const [user, setUser] = useState(initial.user)
  const [token, setToken] = useState(initial.token)

  const login = ({ user: nextUser, token: nextToken }) => {
    setAuth({ user: nextUser, token: nextToken })
    setUser(nextUser)
    setToken(nextToken)
  }

  const logout = () => {
    clearAuth()
    setUser(null)
    setToken(null)
  }

  const value = useMemo(() => ({ user, token, login, logout }), [user, token])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

