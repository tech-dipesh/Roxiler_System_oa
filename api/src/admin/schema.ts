import { z } from "zod"
import { Role } from "@/generated/prisma/client"
import { fields, paging, search } from "@/infra/fields"
const role = z.enum(Role, "Please enter a valid role, for example ADMIN")
const owner = "Please enter an ownerId, for example 1"
export const newUserSchema = z.object({ ...fields, role })
export const newStoreSchema = z.object({
  name: fields.name,
  email: fields.email,
  address: fields.address,
  ownerId: z.number(owner).int(owner).positive(owner),
})
export const usersSchema = z.object({
  name: search,
  email: search,
  address: search,
  role: role.optional(),
  sort: z.enum(["name", "email", "address", "role"], "Please enter a valid sort, for example name").default("name"),
  ...paging,
})
export const storesSchema = z.object({
  name: search,
  email: search,
  address: search,
  sort: z.enum(["name", "email", "address", "rating"], "Please enter a valid sort, for example name").default("name"),
  ...paging,
})
export type NewUser = z.infer<typeof newUserSchema>
export type NewStore = z.infer<typeof newStoreSchema>
export type UsersQuery = z.infer<typeof usersSchema>
export type StoresQuery = z.infer<typeof storesSchema>
