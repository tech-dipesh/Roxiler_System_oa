import { jwtVerify, SignJWT } from "jose"
import type { CookieOptions } from "express"
import { z } from "zod"
import { Role } from "@/generated/prisma/client"
import { env } from "@/infra/env"
import { fail } from "@/infra/errors"
import type { Middleware } from "@/infra/http"
const secret = new TextEncoder().encode(env.JWTKEY)
const claims = z.object({ id: z.number(), role: z.enum(Role) })
const session = z.object({ token: z.string() })
export const cookie: CookieOptions = { httpOnly: true, secure: env.NODE_ENV === "production", sameSite: "lax", maxAge: 7 * 24 * 60 * 60 * 1000 }
export const signToken = (id: number, role: Role) => new SignJWT({ id, role }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(secret)
export const auth: Middleware = async (req, _res, next) => {
  const found = session.safeParse(req.cookies)
  if (!found.success) { next(fail(401, "please login first")); return }
  try {
    const { payload } = await jwtVerify(found.data.token, secret, { algorithms: ["HS256"] })
    req.user = claims.parse(payload)
  } catch { next(fail(401, "your session is invalid or expired, please login again")); return }
  next()
}
export const only = (...roles: Role[]): Middleware => (req, _res, next) => {
  if (!roles.includes(req.user.role)) { next(fail(403, "you can't access this")); return }
  next()
}
