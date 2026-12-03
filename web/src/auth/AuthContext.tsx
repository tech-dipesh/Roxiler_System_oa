import axios from "axios"
import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import type { Role } from "@/auth/roles"
import { api } from "@/infra/api"
export type User = { id: number; name: string; email: string; address: string; role: Role }
type Auth = {
  user: User | null | undefined
  login: (email: string, password: string) => Promise<void>
  signup: (body: { name: string; email: string; address: string; password: string }) => Promise<void>
  logout: () => Promise<void>
}
const AuthContext = createContext<Auth | null>(null)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>()
  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      try { setUser((await api.get<User>("/auth/me", { signal: controller.signal })).data) } catch (err) { if (!axios.isCancel(err)) setUser(null) }
    }
    void load()
    return () => { controller.abort() }
  }, [])
  const login = async (email: string, password: string) => { setUser((await api.post<User>("/auth/login", { email, password })).data) }
  const signup = async (body: { name: string; email: string; address: string; password: string }) => { setUser((await api.post<User>("/auth/signup", body)).data) }
  const logout = async () => { await api.post("/auth/logout"); setUser(null) }
  return <AuthContext value={{ user, login, signup, logout }}>{children}</AuthContext>
}
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error("useAuth needs an AuthProvider above it")
  return auth
}
