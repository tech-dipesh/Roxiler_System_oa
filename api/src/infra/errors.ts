import type { ErrorRequestHandler } from "express"
import { Prisma } from "@/generated/prisma/client"
export const fail = (status: number, message: string) => Object.assign(new Error(message), { status })
export const prismaCode = (err: unknown) => (err instanceof Prisma.PrismaClientKnownRequestError ? err.code : undefined)
export const errorHandler: ErrorRequestHandler = (err: Error & { status?: number }, _req, res, _next) => {
  const status = err.status ?? 500
  if (status >= 500) console.error(err)
  res.status(status).json({ error: status < 500 ? err.message : "something went wrong" })
}
