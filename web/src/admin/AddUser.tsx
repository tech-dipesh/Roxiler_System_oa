import { Link } from "react-router"
import { api } from "@/infra/api"
import { newUserSchema } from "@/infra/fields"
import { useForm } from "@/infra/useForm"
import { Field, Notice, PageHead, SelectField, buttonStyle } from "@/ui/controls"
export default function AddUser() {
  const form = useForm({ name: "", email: "", address: "", password: "", role: "USER" }, newUserSchema, async (v) => { await api.post("/admin/users", v) }, true)
  return (
    <div className="flex max-w-lg flex-col gap-6">
      <PageHead title="Add user" />
      <form onSubmit={form.onSubmit} noValidate className="flex flex-col gap-4">
        <Field label="Name" error={form.errors.name} {...form.bind("name")} />
        <Field label="Email" type="email" error={form.errors.email} {...form.bind("email")} />
        <Field label="Address" area error={form.errors.address} {...form.bind("address")} />
        <Field label="Password" type="password" autoComplete="new-password" error={form.errors.password} {...form.bind("password")} />
        <SelectField label="Role" error={form.errors.role} {...form.bind("role")}>
          <option value="USER">Normal user</option>
          <option value="ADMIN">Admin</option>
          <option value="OWNER">Store owner</option>
        </SelectField>
        {form.error && <Notice kind="error">{form.error}</Notice>}
        {form.done && <Notice kind="success">User added.</Notice>}
        <div className="flex items-center gap-4">
          <button type="submit" disabled={form.loading} className={buttonStyle("primary")}>{form.loading ? "Adding..." : "Add user"}</button>
          <Link to="/admin/users" className="text-sm underline">Back to users</Link>
        </div>
      </form>
    </div>
  )
}
