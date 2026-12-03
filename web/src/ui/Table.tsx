import type { ReactNode } from "react"
import { pageSize } from "@/infra/useListQuery"
import { buttonStyle } from "@/ui/controls"
import { SortIcon } from "@/ui/icons"
export type Column<Row> = { label: string; sort?: string; mono?: boolean; render: (row: Row) => ReactNode }
type TableProps<Row> = { caption: string; rows: Row[]; columns: Column<Row>[]; sort: string; order: string; onSort: (key: string) => void }
export function Table<Row extends { id: number }>({ caption, rows, columns, sort, order, onSort }: TableProps<Row>) {
  return (
    <div className="overflow-x-auto border border-line">
      <table className="w-full min-w-lg border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.label} scope="col" aria-sort={col.sort && sort === col.sort ? (order === "asc" ? "ascending" : "descending") : undefined} className="border-b border-line px-3 font-heading text-base font-semibold text-muted">
                {col.sort ? (
                  <button type="button" onClick={() => { if (col.sort) onSort(col.sort) }} className="inline-flex min-h-11 items-center gap-1 text-ink">
                    {col.label}
                    <SortIcon dir={sort === col.sort ? order : undefined} />
                  </button>
                ) : col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-line last:border-b-0">
              {columns.map((col) => <td key={col.label} className={`px-3 py-2 align-top break-words ${col.mono ? "font-mono" : ""}`}>{col.render(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export function Pager({ page, total, onPage }: { page: number; total: number; onPage: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 font-mono text-sm text-muted">
      <span>{total.toString()} {total === 1 ? "result" : "results"}, page {page.toString()} of {pages.toString()}</span>
      <div className="flex gap-2">
        <button type="button" disabled={page <= 1} onClick={() => { onPage(page - 1) }} className={buttonStyle()}>Previous</button>
        <button type="button" disabled={page >= pages} onClick={() => { onPage(page + 1) }} className={buttonStyle()}>Next</button>
      </div>
    </div>
  )
}
