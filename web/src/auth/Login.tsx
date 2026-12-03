import { Link, Navigate } from "react-router"
import { useAuth } from "@/auth/AuthContext"
import { AuthLayout } from "@/auth/AuthLayout"
import { home } from "@/auth/roles"
import { loginSchema } from "@/infra/fields"
import { useForm } from "@/infra/useForm"
import { Field, Notice, buttonStyle } from "@/ui/controls"
export default function Login() {
  const { user, login } = useAuth()
  const form = useForm({ email: "", password: "" }, loginSchema, (v) => login(v.email, v.password))
  if (user) return <Navigate to={home[user.role]} replace />
  return (
    <AuthLayout title="Rate the stores you use" text="One login for admins, store owners and everyone who rates stores.">
      <form onSubmit={form.onSubmit} noValidate className="flex flex-col gap-4">
        <Field label="Email" type="email" autoComplete="email" error={form.errors.email} {...form.bind("email")} />
        <Field label="Password" type="password" autoComplete="current-password" error={form.errors.password} {...form.bind("password")} />
        {form.error && <Notice kind="error">{form.error}</Notice>}
        <button type="submit" disabled={form.loading} className={buttonStyle("primary")}>{form.loading ? "Logging in..." : "Log in"}</button>
        <p className="text-sm text-muted">New here? <Link to="/signup" className="text-ink underline">Create an account</Link></p>
      </form>
    </AuthLayout>
  )
}
