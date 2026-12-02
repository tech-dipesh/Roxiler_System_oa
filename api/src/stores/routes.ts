import { Router } from "express"
import type { Response } from "express"
import { listSchema, rateSchema } from "@/stores/schema"
import type { ListQuery, Rate } from "@/stores/schema"
import { listStores, rateStore } from "@/stores/service"
import { auth, only } from "@/infra/auth"
import { idParam } from "@/infra/fields"
import type { Id } from "@/infra/fields"
import type { Req } from "@/infra/http"
import { validate } from "@/infra/validate"
export const storesRouter = Router()
storesRouter.use(auth, only("USER"))
storesRouter.get("/", validate(listSchema, "query"), async (req: Req<unknown, ListQuery>, res: Response) => {
  const { stores, total } = await listStores({ ...req.query, userId: req.user.id })
  res.json({ stores: stores.map(({ email, ...store }) => store), total })
})
storesRouter.post("/:id/ratings", validate(idParam, "params"), validate(rateSchema), async (req: Req<Rate, unknown, Id>, res: Response) => {
  res.status(201).json(await rateStore(req.user.id, req.params.id, req.body.value))
})
