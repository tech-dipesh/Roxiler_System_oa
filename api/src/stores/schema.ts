import { z } from "zod"
import { paging, search } from "@/infra/fields"
export const listSchema = z.object({
  name: search,
  address: search,
  sort: z.enum(["name", "address", "rating"], "Please enter a valid sort, for example name").default("name"),
  ...paging,
})
const rating = "Please enter a rating from 1 to 5, for example 4"
export const rateSchema = z.object({ value: z.number(rating).int(rating).min(1, rating).max(5, rating) })
export type ListQuery = z.infer<typeof listSchema>
export type Rate = z.infer<typeof rateSchema>
