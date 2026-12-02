import { Router } from "express"
import type { Response } from "express"
import { dashboardSchema } from "@/owner/schema"
import type { DashboardQuery } from "@/owner/schema"
import { dashboard } from "@/owner/service"
import { auth, only } from "@/infra/auth"
import type { Req } from "@/infra/http"
import { validate } from "@/infra/validate"
export const ownerRouter = Router()
ownerRouter.use(auth, only("OWNER"))
ownerRouter.get("/dashboard", validate(dashboardSchema, "query"), async (req: Req<unknown, DashboardQuery>, res: Response) => res.json(await dashboard(req.user.id, req.query)))
