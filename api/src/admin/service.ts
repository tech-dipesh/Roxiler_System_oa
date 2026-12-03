import type { Prisma } from "@/generated/prisma/client"
import type { NewStore, UsersQuery } from "@/admin/schema"
import { publicUser } from "@/auth/service"
import { db } from "@/infra/db"
import { fail, prismaCode } from "@/infra/errors"
import { oneDecimal } from "@/infra/rating"
export async function stats() {
  const [users, stores, ratings] = await Promise.all([db.user.count(), db.store.count(), db.rating.count()])
  return { users, stores, ratings }
}
export async function listUsers({ name, email, address, role, sort, order, page, limit }: UsersQuery) {
  const where = {
    name: { contains: name, mode: "insensitive" },
    email: { contains: email, mode: "insensitive" },
    address: { contains: address, mode: "insensitive" },
    role,
  } satisfies Prisma.UserWhereInput
  const orderBy = { name: { name: order }, email: { email: order }, address: { address: order }, role: { role: order } }[sort]
  const [users, total] = await Promise.all([
    db.user.findMany({ where, orderBy: [orderBy, { id: "asc" }], skip: (page - 1) * limit, take: limit, select: { ...publicUser, store: { select: { id: true } } } }),
    db.user.count({ where }),
  ])
  const storeIds = users.flatMap(({ store }) => (store ? [store.id] : []))
  const averages = await db.rating.groupBy({ by: ["storeId"], where: { storeId: { in: storeIds } }, _avg: { value: true } })
  const byStore = new Map(averages.map((row) => [row.storeId, row._avg.value]))
  return { users: users.map(({ store, ...user }) => ({ ...user, rating: store ? oneDecimal(byStore.get(store.id) ?? null) : null })), total }
}
export async function getUser(id: number) {
  const user = await db.user.findUnique({ where: { id }, select: { ...publicUser, store: { select: { id: true, name: true } } } })
  if (!user) throw fail(404, "user not found")
  const summary = user.store ? await db.rating.aggregate({ where: { storeId: user.store.id }, _avg: { value: true } }) : null
  return { ...user, rating: oneDecimal(summary?._avg.value ?? null) }
}
export async function createStore(data: NewStore) {
  const owner = await db.user.findUnique({ where: { id: data.ownerId }, select: { role: true } })
  if (owner?.role !== "OWNER") throw fail(400, "ownerId must be a user with the OWNER role")
  try {
    return await db.store.create({ data, select: { id: true, name: true, email: true, address: true, ownerId: true } })
  } catch (err) {
    if (prismaCode(err) === "P2002") throw fail(409, "this store email is used or the owner already has a store")
    throw err
  }
}
