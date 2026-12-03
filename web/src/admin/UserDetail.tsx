import { Link, useParams } from "react-router"
import { roleLabel } from "@/auth/roles"
import type { Role } from "@/auth/roles"
import { useFetchData } from "@/infra/useFetchData"
import { PageHead, Result } from "@/ui/controls"
type Detail = { id: number; name: string; email: string; address: string; role: Role; store: { id: number; name: string } | null; rating: number | null }
export default function UserDetail() {
  const { id } = useParams()
  const user = useFetchData<Detail>(`/admin/users/${id ?? ""}`)
  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <PageHead title="User details" />
      <Result state={user}>
        {(u) => (
          <dl className="grid gap-x-6 gap-y-3 border border-line p-4 sm:grid-cols-[8rem_1fr]">
            <dt className="text-muted">Name</dt><dd className="wrap-break-word">{u.name}</dd>
            <dt className="text-muted">Email</dt><dd className="wrap-break-word">{u.email}</dd>
            <dt className="text-muted">Address</dt><dd className="wrap-break-word whitespace-pre-wrap">{u.address || "-"}</dd>
            <dt className="text-muted">Role</dt><dd>{roleLabel[u.role]}</dd>
            {u.role === "OWNER" && (
              <>
                <dt className="text-muted">Store</dt><dd>{u.store?.name ?? "No store yet"}</dd>
                <dt className="text-muted">Rating</dt><dd className="font-mono">{u.rating?.toFixed(1) ?? "No ratings yet"}</dd>
              </>
            )}
          </dl>
        )}
      </Result>
      <Link to="/admin/users" className="text-sm underline">Back to users</Link>
    </div>
  )
}
