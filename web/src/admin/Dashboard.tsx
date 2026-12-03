import { useFetchData } from "@/infra/useFetchData"
import { PageHead, Result } from "@/ui/controls"
type Stats = { users: number; stores: number; ratings: number }
export default function Dashboard() {
  const stats = useFetchData<Stats>("/admin/stats")
  return (
    <div className="flex flex-col gap-6">
      <PageHead title="Dashboard" />
      <Result state={stats}>
        {(data) => (
          <dl className="grid divide-y divide-line border border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-4"><dt className="text-muted">Total users</dt><dd className="font-mono text-5xl">{data.users}</dd></div>
            <div className="p-4"><dt className="text-muted">Total stores</dt><dd className="font-mono text-5xl">{data.stores}</dd></div>
            <div className="p-4 sm:pl-5"><dt className="text-muted">Total ratings</dt><dd className="font-mono text-5xl">{data.ratings}</dd></div>
          </dl>
        )}
      </Result>
    </div>
  )
}
