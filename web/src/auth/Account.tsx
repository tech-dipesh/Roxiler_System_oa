import { useAuth } from "@/auth/AuthContext"
import { roleLabel } from "@/auth/roles"
import { api } from "@/infra/api"
import { passwordSchema } from "@/infra/fields"
import { useForm } from "@/infra/useForm"
import { Field, Notice, PageHead, buttonStyle } from "@/ui/controls"
export default function Account() {
  const { user } = useAuth()
  const form = useForm({ oldPassword: "", newPassword: "" }, passwordSchema, async (v) => { await api.patch("/auth/password", v) }, true)
  return (
    <div className="flex max-w-lg flex-col gap-6">
      <PageHead title="Account" />
      <p className="font-mono text-sm text-muted">{user?.email} ({user ? roleLabel[user.role] : ""})</p>
      <form onSubmit={form.onSubmit} noValidate className="flex flex-col gap-4">
        <Field label="Current password" type="password" autoComplete="current-password" error={form.errors.oldPassword} {...form.bind("oldPassword")} />
        <Field label="New password" type="password" autoComplete="new-password" error={form.errors.newPassword} {...form.bind("newPassword")} />
        {form.error && <Notice kind="error">{form.error}</Notice>}
        {form.done && <Notice kind="success">Password updated.</Notice>}
        <button type="submit" disabled={form.loading} className={`${buttonStyle("primary")} self-start`}>{form.loading ? "Updating..." : "Update password"}</button>
      </form>
    </div>
  )
}
