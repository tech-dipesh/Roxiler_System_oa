import type { ButtonHTMLAttributes, ChangeEvent, ReactNode } from "react"
import type { Fetched } from "@/infra/useFetchData"
const base = "inline-flex min-h-11 items-center justify-center px-4 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-50"
export const buttonStyle = (kind: "primary" | "plain" = "plain") => `${base} ${kind === "primary" ? "border border-accent bg-accent text-page" : "border border-muted text-ink hover:border-ink"}`
export const pageTitle = "font-heading text-3xl leading-[1.1] font-bold tracking-[-0.03em] md:text-5xl"
const input = "min-h-11 w-full border border-muted bg-page px-3 py-2 text-base text-ink aria-invalid:border-danger"
export function Button({ kind, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: "primary" | "plain" }) {
  return <button type="button" className={buttonStyle(kind)} {...rest} />
}
type FieldProps = {
  label: string
  name: string
  value?: string
  defaultValue?: string
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
  error?: string | undefined
  type?: string
  autoComplete?: string
  area?: boolean
}
export function Field({ label, name, error, area, type, ...rest }: FieldProps) {
  const shared = { id: name, name, "aria-invalid": Boolean(error), "aria-describedby": error ? `${name}-error` : undefined, ...rest }
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm text-muted">{label}</label>
      {area ? <textarea rows={3} className={`${input} min-h-24`} {...shared} /> : <input type={type ?? "text"} className={input} {...shared} />}
      {error && <p id={`${name}-error`} className="text-sm text-danger">{error}</p>}
    </div>
  )
}
export function SelectField({ label, name, error, children, ...rest }: Omit<FieldProps, "type" | "area" | "autoComplete"> & { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm text-muted">{label}</label>
      <select id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className={input} {...rest}>{children}</select>
      {error && <p id={`${name}-error`} className="text-sm text-danger">{error}</p>}
    </div>
  )
}
export const Notice = ({ kind, children }: { kind: "error" | "success"; children: ReactNode }) => (
  <p role={kind === "error" ? "alert" : "status"} className={kind === "error" ? "text-sm text-danger" : "border-l-2 border-ink pl-2 text-sm text-ink"}>{children}</p>
)
export const Loading = () => <p role="status" className="py-4 font-mono text-sm text-muted">Loading...</p>
export const Empty = ({ children }: { children: ReactNode }) => <p className="border border-line px-3 py-6 text-muted">{children}</p>
export function ErrorBox({ message, retry }: { message: string; retry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 border border-danger p-3">
      <p>{message}</p>
      <Button onClick={retry}>Try again</Button>
    </div>
  )
}
export function Result<T>({ state, children }: { state: Fetched<T>; children: (data: T) => ReactNode }) {
  if (state.error) return <ErrorBox message={state.error} retry={state.reload} />
  if (!state.data) return <Loading />
  return <div aria-busy={state.loading} className={state.loading ? "opacity-60" : undefined}>{children(state.data)}</div>
}
export const PageHead = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="flex flex-wrap items-end justify-between gap-3">
    <h1 className={pageTitle}>{title}</h1>
    {children}
  </div>
)
