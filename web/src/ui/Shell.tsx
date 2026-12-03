import { Suspense, useEffect, useRef, useState } from "react"
import { Link, NavLink, Outlet } from "react-router"
import { useAuth } from "@/auth/AuthContext"
import { roleLabel } from "@/auth/roles"
import type { Role } from "@/auth/roles"
import { errorText } from "@/infra/api"
import { Loading, Notice } from "@/ui/controls"
import { MenuIcon } from "@/ui/icons"
const links: Record<Role, { to: string; label: string; end?: boolean }[]> = {
  ADMIN: [{ to: "/admin", label: "Dashboard", end: true }, { to: "/admin/users", label: "Users" }, { to: "/admin/stores", label: "Stores" }],
  USER: [{ to: "/stores", label: "Stores" }],
  OWNER: [{ to: "/owner", label: "Dashboard" }],
}
function AccountMenu() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => { if (!(e.target instanceof Node && box.current?.contains(e.target))) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => { document.removeEventListener("mousedown", onClick); document.removeEventListener("keydown", onKey) }
  }, [open])
  const out = async () => {
    try { await logout() } catch (err) { setError(errorText(err)) }
  }
  if (!user) return null
  return (
    <div ref={box} className="relative">
      <button type="button" aria-expanded={open} aria-controls="account-menu" onClick={() => { setOpen(!open) }} className="flex min-h-11 max-w-48 flex-col items-end justify-center px-2 text-right sm:max-w-72">
        <span className="w-full truncate text-sm font-semibold">{user.name}</span>
        <span className="font-mono text-xs text-muted">{roleLabel[user.role]}</span>
      </button>
      {open && (
        <div id="account-menu" className="absolute top-full right-0 z-20 mt-1 flex w-56 flex-col border border-muted bg-page p-1 shadow-hard">
          <p className="truncate px-3 py-2 font-mono text-xs text-muted">{user.email}</p>
          <Link to="/account" onClick={() => { setOpen(false) }} className="flex min-h-11 items-center px-3 text-sm hover:bg-line">Change password</Link>
          <button type="button" onClick={() => { void out() }} className="flex min-h-11 items-center px-3 text-left text-sm hover:bg-line">Log out</button>
          {error && <div className="px-3 py-2"><Notice kind="error">{error}</Notice></div>}
        </div>
      )}
    </div>
  )
}
export function Shell() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  if (!user) return null
  return (
    <div className="relative flex min-h-dvh flex-col">
      <header className="flex h-12 items-center justify-between border-b border-line px-3">
        <div className="flex items-center gap-2">
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} title={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => { setOpen(!open) }} className="grid size-11 place-items-center md:hidden"><MenuIcon /></button>
          <span className="font-heading text-lg font-bold whitespace-nowrap">Store ratings</span>
        </div>
        <AccountMenu />
      </header>
      <div className="flex flex-1">
        <nav aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-12 z-10 flex-col border-b border-line bg-page md:static md:flex md:w-44 md:shrink-0 md:border-r md:border-b-0`}>
          {links[user.role].map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} onClick={() => { setOpen(false) }} className={({ isActive }) => `flex min-h-11 items-center border-l-2 px-3 text-sm ${isActive ? "border-accent text-ink" : "border-transparent text-muted"}`}>{link.label}</NavLink>
          ))}
        </nav>
        <main className="min-w-0 flex-1 p-4 md:p-6"><Suspense fallback={<Loading />}><Outlet /></Suspense></main>
      </div>
    </div>
  )
}
