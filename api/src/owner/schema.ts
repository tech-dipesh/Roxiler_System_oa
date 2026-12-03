import { z } from "zod"
import { paging } from "@/infra/fields"
export const dashboardSchema = z.object({
  sort: z.enum(["name", "email", "rating", "date"], "Please enter a valid sort, for example name").default("name"),
  ...paging,
})
export type DashboardQuery = z.infer<typeof dashboardSchema>
