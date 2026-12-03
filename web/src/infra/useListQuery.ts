import { useSearchParams } from "react-router"
export const pageSize = 10
export function useListQuery(defaultSort = "name") {
  const [params, setParams] = useSearchParams()
  const sort = params.get("sort") ?? defaultSort
  const order = params.get("order") === "desc" ? "desc" : "asc"
  const page = Number(params.get("page")) || 1
  const query = new URLSearchParams(params)
  query.set("limit", pageSize.toString())
  const update = (changes: Record<string, string>) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      Object.entries({ page: "", ...changes }).forEach(([key, value]) => { if (value) next.set(key, value); else next.delete(key) })
      return next
    })
  }
  const toggle = (key: string) => { update({ sort: key, order: sort === key && order === "asc" ? "desc" : "asc" }) }
  return { params, query: query.toString(), sort, order, page, update, toggle }
}
