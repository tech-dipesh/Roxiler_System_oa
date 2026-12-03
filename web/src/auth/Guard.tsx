import { Navigate, Outlet } from "react-router"
import { useAuth } from "@/auth/AuthContext"
import { home } from "@/auth/roles"
import type { Role } from "@/auth/roles"
import { Loading } from "@/ui/controls"
export function Guard({ roles }: { roles?: Role[] }) {
  const { user } = useAuth()
  if (user === undefined) return <Loading />
  if (user === null) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to={home[user.role]} replace />
  return <Outlet />
}
