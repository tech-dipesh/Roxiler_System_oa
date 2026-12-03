import { Link, Navigate } from "react-router"
import { useAuth } from "@/auth/AuthContext"
import { AuthLayout } from "@/auth/AuthLayout"
import { home } from "@/auth/roles"
import { signupSchema } from "@/infra/fields"
import { useForm } from "@/infra/useForm"
import { Field, Notice, buttonStyle } from "@/ui/controls"
export default function Signup() {
  const { user, signup } = useAuth()
  const form = useForm({ name: "", email: "", address: "", password: "" }, signupSchema, signup)
  if (user) return <Navigate to={home[user.role]} replace />
  return (
    <AuthLayout title="Create your account" text="Normal users can rate stores from 1 to 5. Admins and store owners are added by an admin.">
      <form onSubmit={form.onSubmit} noValidate className="flex flex-col gap-4">
        <Field label="Name" autoComplete="name" error={form.errors.name} {...form.bind("name")} />
        <Field label="Email" type="email" autoComplete="email" error={form.errors.email} {...form.bind("email")} />
        <Field label="Address" area autoComplete="street-address" error={form.errors.address} {...form.bind("address")} />
        <Field label="Password" type="password" autoComplete="new-password" error={form.errors.password} {...form.bind("password")} />
        {form.error && <Notice kind="error">{form.error}</Notice>}
        <button type="submit" disabled={form.loading} className={buttonStyle("primary")}>{form.loading ? "Creating account..." : "Create account"}</button>
        <p className="text-sm text-muted">Already have an account? <Link to="/login" className="text-ink underline">Log in</Link></p>
      </form>
    </AuthLayout>
  )
}
