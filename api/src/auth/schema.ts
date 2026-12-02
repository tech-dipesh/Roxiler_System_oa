import { z } from "zod"
import { fields, req } from "@/infra/fields"
export const signupSchema = z.object(fields)
export const loginSchema = z.object({ email: fields.email, password: req("password") })
export const passwordSchema = z.object({ oldPassword: req("old password"), newPassword: fields.password })
export type Signup = z.infer<typeof signupSchema>
export type Login = z.infer<typeof loginSchema>
export type Password = z.infer<typeof passwordSchema>
