import { Link } from "react-router"
import { useFetchData } from "@/infra/useFetchData"
import { useListQuery } from "@/infra/useListQuery"
import { Empty, PageHead, Result, buttonStyle } from "@/ui/controls"
import { Filters } from "@/ui/Filters"
import { Pager, Table } from "@/ui/Table"
import type { Column } from "@/ui/Table"
type Row = { id: number; name: string; email: string; address: string; rating: number | null }
const columns: Column<Row>[] = [
  { label: "Name", sort: "name", render: (s) => s.name },
  { label: "Email", sort: "email", render: (s) => s.email },
  { label: "Address", sort: "address", render: (s) => s.address },
  { label: "Rating", sort: "rating", mono: true, render: (s) => s.rating?.toFixed(1) ?? "No ratings" },
]
export default function Stores() {
  const list = useListQuery()
  const stores = useFetchData<{ stores: Row[]; total: number }>(`/admin/stores?${list.query}`)
  return (
    <div className="flex flex-col gap-4">
      <PageHead title="Stores"><Link to="/admin/stores/new" className={buttonStyle("primary")}>Add store</Link></PageHead>
      <Filters fields={[{ name: "name", label: "Name" }, { name: "email", label: "Email" }, { name: "address", label: "Address" }]} params={list.params} onApply={list.update} />
      <Result state={stores}>
        {({ stores: rows, total }) => rows.length === 0 ? <Empty>No stores match these filters.</Empty> : (
          <>
            <Table caption="Stores" rows={rows} columns={columns} sort={list.sort} order={list.order} onSort={list.toggle} />
            <Pager page={list.page} total={total} onPage={(page) => { list.update({ page: page.toString() }) }} />
          </>
        )}
      </Result>
    </div>
  )
}
