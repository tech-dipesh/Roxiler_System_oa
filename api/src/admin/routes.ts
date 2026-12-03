import { Router } from "express"
import type { Response } from "express"
import { newStoreSchema, newUserSchema, storesSchema, usersSchema } from "@/admin/schema"
import type { NewStore, NewUser, StoresQuery, UsersQuery } from "@/admin/schema"
import { createStore, getUser, listUsers, stats } from "@/admin/service"
import { createUser } from "@/auth/service"
import { listStores } from "@/stores/service"
import { auth, only } from "@/infra/auth"
import { idParam } from "@/infra/fields"
import type { Id } from "@/infra/fields"
import type { Req } from "@/infra/http"
import { validate } from "@/infra/validate"
export const adminRouter = Router()
adminRouter.use(auth, only("ADMIN"))
adminRouter.get("/stats", async (_req: Req, res: Response) => res.json(await stats()))
adminRouter.get("/users", validate(usersSchema, "query"), async (req: Req<unknown, UsersQuery>, res: Response) => res.json(await listUsers(req.query)))
adminRouter.get("/users/:id", validate(idParam, "params"), async (req: Req<unknown, unknown, Id>, res: Response) => res.json(await getUser(req.params.id)))
adminRouter.post("/users", validate(newUserSchema), async (req: Req<NewUser>, res: Response) => res.status(201).json(await createUser(req.body)))
adminRouter.get("/stores", validate(storesSchema, "query"), async (req: Req<unknown, StoresQuery>, res: Response) => {
  const { stores, total } = await listStores(req.query)
  res.json({ stores: stores.map(({ myRating, ...store }) => store), total })
})
adminRouter.post("/stores", validate(newStoreSchema), async (req: Req<NewStore>, res: Response) => res.status(201).json(await createStore(req.body)))
