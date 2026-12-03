import { useFetchData } from "@/infra/useFetchData"
import { useListQuery } from "@/infra/useListQuery"
import { Empty, PageHead, Result } from "@/ui/controls"
import { Pager, Table } from "@/ui/Table"
import type { Column } from "@/ui/Table"
type Rater = { id: number; name: string; email: string; rating: number; createdAt: string }
type Data = { store: { id: number; name: string }; average: number | null; total: number; ratings: Rater[] }
const columns: Column<Rater>[] = [
  { label: "Name", sort: "name", render: (r) => r.name },
  { label: "Email", sort: "email", render: (r) => r.email },
  { label: "Rating", sort: "rating", mono: true, render: (r) => r.rating },
  { label: "Date", sort: "date", mono: true, render: (r) => new Date(r.createdAt).toLocaleDateString() },
]
export default function Dashboard() {
  const list = useListQuery()
  const data = useFetchData<Data>(`/owner/dashboard?${list.query}`)
  return (
    <div className="flex flex-col gap-6">
      <Result state={data}>
        {({ store, average, total, ratings }) => (
          <div className="flex flex-col gap-6">
            <div className="grid items-end gap-4 md:grid-cols-5">
              <div className="flex flex-col gap-1 md:col-span-3">
                <PageHead title={store.name} />
                <p className="text-muted">Average rating</p>
              </div>
              <p className="font-mono text-6xl md:col-span-2 md:text-7xl">{average?.toFixed(1) ?? "-"}<span className="ml-3 text-base text-muted">from {total} ratings</span></p>
            </div>
            {ratings.length === 0 ? <Empty>No one has rated your store yet.</Empty> : (
              <div>
                <Table caption="Users who rated your store" rows={ratings} columns={columns} sort={list.sort} order={list.order} onSort={list.toggle} />
                <Pager page={list.page} total={total} onPage={(page) => { list.update({ page: page.toString() }) }} />
              </div>
            )}
          </div>
        )}
      </Result>
    </div>
  )
}
