import { Navigate } from "react-router"
import { useAuth } from "@/auth/AuthContext"
import { home } from "@/auth/roles"
import { Loading } from "@/ui/controls"
export default function Home() {
  const { user } = useAuth()
  if (user === undefined) return <Loading />
  return <Navigate to={user ? home[user.role] : "/login"} replace />
}
