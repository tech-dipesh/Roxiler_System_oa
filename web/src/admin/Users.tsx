import { Link } from "react-router"
import { roleLabel } from "@/auth/roles"
import type { Role } from "@/auth/roles"
import { useFetchData } from "@/infra/useFetchData"
import { useListQuery } from "@/infra/useListQuery"
import { Empty, PageHead, Result, SelectField, buttonStyle } from "@/ui/controls"
import { Filters } from "@/ui/Filters"
import { Pager, Table } from "@/ui/Table"
import type { Column } from "@/ui/Table"
type Row = { id: number; name: string; email: string; address: string; role: Role; rating: number | null }
const columns: Column<Row>[] = [
  { label: "Name", sort: "name", render: (u) => <Link to={`/admin/users/${u.id.toString()}`} className="underline">{u.name}</Link> },
  { label: "Email", sort: "email", render: (u) => u.email },
  { label: "Address", sort: "address", render: (u) => u.address },
  { label: "Role", sort: "role", render: (u) => roleLabel[u.role] },
  { label: "Rating", mono: true, render: (u) => (u.role === "OWNER" ? (u.rating?.toFixed(1) ?? "No ratings") : "-") },
]
export default function Users() {
  const list = useListQuery()
  const users = useFetchData<{ users: Row[]; total: number }>(`/admin/users?${list.query}`)
  return (
    <div className="flex flex-col gap-4">
      <PageHead title="Users"><Link to="/admin/users/new" className={buttonStyle("primary")}>Add user</Link></PageHead>
      <Filters fields={[{ name: "name", label: "Name" }, { name: "email", label: "Email" }, { name: "address", label: "Address" }]} params={list.params} onApply={list.update}>
        <SelectField label="Role" name="role" defaultValue={list.params.get("role") ?? ""}>
          <option value="">All roles</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">Normal user</option>
          <option value="OWNER">Store owner</option>
        </SelectField>
      </Filters>
      <Result state={users}>
        {({ users: rows, total }) => rows.length === 0 ? <Empty>No users match these filters.</Empty> : (
          <>
            <Table caption="Users" rows={rows} columns={columns} sort={list.sort} order={list.order} onSort={list.toggle} />
            <Pager page={list.page} total={total} onPage={(page) => { list.update({ page: page.toString() }) }} />
          </>
        )}
      </Result>
    </div>
  )
}
