import { Link } from "react-router"
import { api } from "@/infra/api"
import { newStoreSchema } from "@/infra/fields"
import { useFetchData } from "@/infra/useFetchData"
import { useForm } from "@/infra/useForm"
import { Field, Notice, PageHead, SelectField, buttonStyle } from "@/ui/controls"
export default function AddStore() {
  const owners = useFetchData<{ users: { id: number; name: string; email: string }[] }>("/admin/users?role=OWNER&sort=name&limit=50")
  const form = useForm({ name: "", email: "", address: "", ownerId: "" }, newStoreSchema, async (v) => { await api.post("/admin/stores", { ...v, ownerId: Number(v.ownerId) }) }, true)
  return (
    <div className="flex max-w-lg flex-col gap-6">
      <PageHead title="Add store" />
      <form onSubmit={form.onSubmit} noValidate className="flex flex-col gap-4">
        <Field label="Store name" error={form.errors.name} {...form.bind("name")} />
        <Field label="Store email" type="email" error={form.errors.email} {...form.bind("email")} />
        <Field label="Address" area error={form.errors.address} {...form.bind("address")} />
        <SelectField label="Store owner" error={form.errors.ownerId} {...form.bind("ownerId")}>
          <option value="">Choose an owner</option>
          {owners.data?.users.map((o) => <option key={o.id} value={o.id}>{o.name} ({o.email})</option>)}
        </SelectField>
        {owners.error && <Notice kind="error">{owners.error}</Notice>}
        {owners.data?.users.length === 0 && <Notice kind="error">No store owners yet. <Link to="/admin/users/new" className="underline">Add a user with the Store owner role</Link> first.</Notice>}
        {form.error && <Notice kind="error">{form.error}</Notice>}
        {form.done && <Notice kind="success">Store added.</Notice>}
        <div className="flex items-center gap-4">
          <button type="submit" disabled={form.loading} className={buttonStyle("primary")}>{form.loading ? "Adding..." : "Add store"}</button>
          <Link to="/admin/stores" className="text-sm underline">Back to stores</Link>
        </div>
      </form>
    </div>
  )
}
