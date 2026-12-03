import { useState } from "react"
import type { ChangeEvent, SubmitEvent } from "react"
import { z } from "zod"
import { errorText } from "@/infra/api"
export function useForm<V extends Record<string, string>>(initial: V, schema: z.ZodObject, send: (values: V) => Promise<void>, reset = false) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const bind = (name: keyof V & string) => ({
    name,
    value: values[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setValues({ ...values, [name]: e.target.value }); setErrors({ ...errors, [name]: undefined }); setDone(false) },
  })
  const submit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const parsed = schema.safeParse(values)
    if (!parsed.success) { setErrors(Object.fromEntries(Object.entries(z.flattenError(parsed.error).fieldErrors).map(([key, list]) => [key, list?.[0]]))); return }
    setErrors({})
    setError("")
    setLoading(true)
    try { await send(values); setDone(true); if (reset) setValues(initial) } catch (err) { setError(errorText(err)) } finally { setLoading(false) }
  }
  return { bind, errors, error, done, loading, onSubmit: (e: SubmitEvent<HTMLFormElement>) => { void submit(e) } }
}
