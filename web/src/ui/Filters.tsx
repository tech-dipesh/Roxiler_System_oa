import type { ReactNode, SubmitEvent } from "react"
import { buttonStyle, Field } from "@/ui/controls"
type FiltersProps = { fields: { name: string; label: string }[]; params: URLSearchParams; onApply: (values: Record<string, string>) => void; children?: ReactNode }
export function Filters({ fields, params, onApply, children }: FiltersProps) {
  const apply = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const values: Record<string, string> = {}
    new FormData(e.currentTarget).forEach((value, key) => { if (typeof value === "string") values[key] = value.trim() })
    onApply(values)
  }
  return (
    <form key={["name", "email", "address", "role"].map((k) => params.get(k) ?? "").join("|")} onSubmit={apply} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Filters">
      {fields.map((f) => <Field key={f.name} name={f.name} label={f.label} defaultValue={params.get(f.name) ?? ""} />)}
      {children}
      <div className="flex items-end"><button type="submit" className={`${buttonStyle()} w-full`}>Apply filters</button></div>
    </form>
  )
}
