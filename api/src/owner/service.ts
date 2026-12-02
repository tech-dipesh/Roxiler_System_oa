import type { DashboardQuery } from "@/owner/schema"
import { db } from "@/infra/db"
import { fail } from "@/infra/errors"
import { oneDecimal } from "@/infra/rating"
export async function dashboard(ownerId: number, { sort, order, page, limit }: DashboardQuery) {
  const store = await db.store.findUnique({ where: { ownerId }, select: { id: true, name: true } })
  if (!store) throw fail(404, "no store is linked to your account yet")
  const where = { storeId: store.id }
  const orderBy = { name: { user: { name: order } }, email: { user: { email: order } }, rating: { value: order }, date: { createdAt: order } }[sort]
  const [summary, ratings] = await Promise.all([
    db.rating.aggregate({ where, _avg: { value: true }, _count: true }),
    db.rating.findMany({ where, orderBy: [orderBy, { id: "asc" }], skip: (page - 1) * limit, take: limit, select: { value: true, createdAt: true, user: { select: { id: true, name: true, email: true } } } }),
  ])
  return { store, average: oneDecimal(summary._avg.value), total: summary._count, ratings: ratings.map(({ user, value, createdAt }) => ({ ...user, rating: value, createdAt })) }
}
