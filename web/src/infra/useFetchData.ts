import axios from "axios"
import { useEffect, useState } from "react"
import { api, errorText } from "@/infra/api"
export type Fetched<T> = { data: T | undefined; error: string | undefined; loading: boolean; reload: () => void }
export function useFetchData<T>(url: string): Fetched<T> {
  const [tick, setTick] = useState(0)
  const [result, setResult] = useState<{ key: string; data?: T; error?: string }>()
  const key = `${url}|${tick.toString()}`
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => { controller.abort(); setResult({ key, error: "The request timed out, please try again" }) }, 15000)
    const load = async () => {
      try { setResult({ key, data: (await api.get<T>(url, { signal: controller.signal })).data }) } catch (err) { if (!axios.isCancel(err)) setResult({ key, error: errorText(err) }) } finally { clearTimeout(timer) }
    }
    void load()
    return () => { clearTimeout(timer); controller.abort() }
  }, [url, key])
  return { data: result?.data, error: result?.key === key ? result.error : undefined, loading: result?.key !== key, reload: () => { setTick((n) => n + 1) } }
}
