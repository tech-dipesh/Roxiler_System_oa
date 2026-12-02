import { Router } from "express"
import type { Response } from "express"
import { rateLimit } from "express-rate-limit"
import { authenticate, createUser, profile, updatePassword } from "@/auth/service"
import { loginSchema, passwordSchema, signupSchema } from "@/auth/schema"
import type { Login, Password, Signup } from "@/auth/schema"
import { auth, cookie, signToken } from "@/infra/auth"
import type { Req } from "@/infra/http"
import { validate } from "@/infra/validate"
export const authRouter = Router()
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false })
authRouter.post("/signup", limiter, validate(signupSchema), async (req: Req<Signup>, res: Response) => {
  const user = await createUser({ ...req.body, role: "USER" })
  res.cookie("token", await signToken(user.id, user.role), cookie)
  res.status(201).json(user)
})
authRouter.post("/login", limiter, validate(loginSchema), async (req: Req<Login>, res: Response) => {
  const user = await authenticate(req.body.email, req.body.password)
  res.cookie("token", await signToken(user.id, user.role), cookie)
  res.json(user)
})
authRouter.post("/logout", (_req: Req, res: Response) => {
  res.clearCookie("token", cookie)
  res.status(204).end()
})
authRouter.get("/me", auth, async (req: Req, res: Response) => res.json(await profile(req.user.id)))
authRouter.patch("/password", auth, limiter, validate(passwordSchema), async (req: Req<Password>, res: Response) => {
  await updatePassword(req.user.id, req.body.oldPassword, req.body.newPassword)
  res.status(204).end()
})
