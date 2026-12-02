import { hash, verify } from "@node-rs/argon2"
import type { Prisma, Role } from "@/generated/prisma/client"
import { db } from "@/infra/db"
import { fail, prismaCode } from "@/infra/errors"
export const publicUser = { id: true, name: true, email: true, address: true, role: true } satisfies Prisma.UserSelect
export async function createUser(data: { name: string; email: string; address: string; password: string; role: Role }) {
  const password = await hash(data.password)
  try {
    return await db.user.create({ data: { ...data, password }, select: publicUser })
  } catch (err) {
    if (prismaCode(err) === "P2002") throw fail(409, "this email is already registered")
    throw err
  }
}
export async function authenticate(email: string, password: string) {
  const found = await db.user.findUnique({ where: { email }, select: { ...publicUser, password: true } })
  const valid = found ? await verify(found.password, password) : false
  if (!found || !valid) throw fail(401, "email or password is wrong")
  const { password: hashed, ...user } = found
  return user
}
export async function profile(id: number) {
  const user = await db.user.findUnique({ where: { id }, select: publicUser })
  if (!user) throw fail(401, "please login again")
  return user
}
export async function updatePassword(id: number, oldPassword: string, newPassword: string) {
  const user = await db.user.findUnique({ where: { id }, select: { password: true } })
  if (!user || !(await verify(user.password, oldPassword))) throw fail(401, "old password is wrong")
  await db.user.update({ where: { id }, data: { password: await hash(newPassword) } })
}
