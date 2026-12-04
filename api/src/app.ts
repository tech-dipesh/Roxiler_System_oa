import cookieParser from "cookie-parser"
import cors from "cors"
import express from "express"
import type { Request, Response } from "express"
import helmet from "helmet"
import { adminRouter } from "@/admin/routes"
import { authRouter } from "@/auth/routes"
import { env } from "@/infra/env"
import { errorHandler } from "@/infra/errors"
import { ownerRouter } from "@/owner/routes"
import { storesRouter } from "@/stores/routes"
export const app = express()
app.use(helmet())
app.use(cors({ origin: env.WEB_URL, credentials: true }))
app.use(express.json({ limit: "10kb" }))
app.use(cookieParser())
app.use("/auth", authRouter)
app.use("/admin", adminRouter)
app.use("/stores", storesRouter)
app.use("/owner", ownerRouter)
app.get("/health", (_req:Request, res: Response) => {
  return res.status(200).json({"message": "Route is Success"})
})
app.use((_req, res) => res.status(404).json({ error: "route not found" }))
app.use(errorHandler)
