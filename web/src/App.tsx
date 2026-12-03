import { Outlet } from "react-router"
import { AuthProvider } from "@/auth/AuthContext"
export default function App() { return <AuthProvider><Outlet /></AuthProvider> }
