import { z } from "zod"
import type { Middleware } from "@/infra/http"
export const validate = (schema: z.ZodType, source: "body" | "query" | "params" = "body"): Middleware => (req, res, next) => {
  const parsed = schema.safeParse(req[source])
  if (!parsed.success) return res.status(400).json({ error: z.flattenError(parsed.error) })
  Object.defineProperty(req, source, { value: parsed.data, writable: true, configurable: true })
  next()
}
