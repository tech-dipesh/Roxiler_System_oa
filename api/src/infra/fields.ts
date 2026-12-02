import { z } from "zod"
export const req = (name: string) => z.string(`Please enter a ${name}`)
export const fields = {
  name: req("name").trim().min(20, "Please enter at least 20 characters for the name").max(60, "Please enter at most 60 characters for the name"),
  email: z.email("Please enter a valid email, for example name@example.com").toLowerCase(),
  address: req("address").trim().max(400, "Please enter at most 400 characters for the address"),
  password: req("password")
    .min(8, "Please enter at least 8 characters for the password")
    .max(16, "Please enter at most 16 characters for the password")
    .regex(/[A-Z]/, "Please enter at least one uppercase letter in the password, for example Secret@123")
    .regex(/[^A-Za-z0-9]/, "Please enter at least one special character in the password, for example Secret@123"),
}
export const search = z.string("Please enter a valid search text").max(400, "Please enter at most 400 characters to search").optional()
export const order = z.enum(["asc", "desc"], "Please enter a valid order, for example asc")
export const paging = {
  page: z.coerce.number("Please enter a valid page, for example 1").int("Please enter a valid page, for example 1").min(1, "Please enter a page of 1 or more, for example 1").default(1),
  limit: z.coerce.number("Please enter a valid limit, for example 10").int("Please enter a valid limit, for example 10").min(1, "Please enter a limit from 1 to 50, for example 10").max(50, "Please enter a limit from 1 to 50, for example 10").default(10),
  order: order.default("asc"),
}
export const idParam = z.object({ id: z.coerce.number("Please enter a valid id, for example 1").int("Please enter a valid id, for example 1").positive("Please enter a valid id, for example 1") })
export type Id = z.infer<typeof idParam>
