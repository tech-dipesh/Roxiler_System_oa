import { useState } from "react"
import { api, errorText } from "@/infra/api"
import { useFetchData } from "@/infra/useFetchData"
import { useListQuery } from "@/infra/useListQuery"
import { Empty, PageHead, Result, buttonStyle } from "@/ui/controls"
import { Filters } from "@/ui/Filters"
import { Pager, Table } from "@/ui/Table"
import type { Column } from "@/ui/Table"
type Store = { id: number; name: string; address: string; rating: number | null; myRating: number | null }
const values = [1, 2, 3, 4, 5]
function RateCell({ store, onDone }: { store: Store; onDone: () => void }) {
  const [pick, setPick] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const submit = async () => {
    setBusy(true)
    setError("")
    try { await api.post(`/stores/${store.id.toString()}/ratings`, { value: pick }); onDone() } catch (err) { setError(errorText(err)) } finally { setBusy(false) }
  }
  if (store.myRating !== null) return <span className="font-mono">{store.myRating} / 5</span>
  return (
    <div className="flex flex-col gap-2">
      <div role="group" aria-label={`Rate ${store.name}`} className="flex gap-1">
        {values.map((n) => <button key={n} type="button" aria-pressed={pick === n} onClick={() => { setPick(n) }} className={`size-11 border font-mono ${pick === n ? "border-accent bg-accent text-page" : "border-muted"}`}>{n}</button>)}
      </div>
      <button type="button" disabled={pick === 0 || busy} onClick={() => { void submit() }} className={`${buttonStyle("primary")} self-start`}>{busy ? "Saving..." : "Submit rating"}</button>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
    </div>
  )
}
export default function Stores() {
  const list = useListQuery()
  const stores = useFetchData<{ stores: Store[]; total: number }>(`/stores?${list.query}`)
  const columns: Column<Store>[] = [
    { label: "Store", sort: "name", render: (s) => s.name },
    { label: "Address", sort: "address", render: (s) => s.address },
    { label: "Overall rating", sort: "rating", mono: true, render: (s) => s.rating?.toFixed(1) ?? "No ratings" },
    { label: "Your rating", render: (s) => <RateCell store={s} onDone={stores.reload} /> },
  ]
  return (
    <div className="flex flex-col gap-4">
      <PageHead title="Stores" />
      <Filters fields={[{ name: "name", label: "Search by name" }, { name: "address", label: "Search by address" }]} params={list.params} onApply={list.update} />
      <Result state={stores}>
        {({ stores: rows, total }) => rows.length === 0 ? <Empty>No stores match your search.</Empty> : (
          <>
            <Table caption="Stores" rows={rows} columns={columns} sort={list.sort} order={list.order} onSort={list.toggle} />
            <Pager page={list.page} total={total} onPage={(page) => { list.update({ page: page.toString() }) }} />
          </>
        )}
      </Result>
    </div>
  )
}
