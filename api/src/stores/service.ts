import { Prisma } from "@/generated/prisma/client"
import { db } from "@/infra/db"
import { fail, prismaCode } from "@/infra/errors"
type StoreQuery = {
  name?: string | undefined
  email?: string | undefined
  address?: string | undefined
  sort: "name" | "email" | "address" | "rating"
  order: "asc" | "desc"
  page: number
  limit: number
  userId?: number
}
type Row = { id: number; name: string; email: string; address: string; rating: number | null; myRating: number | null; total: number }
const columns = { name: "s.name", email: "s.email", address: "s.address", rating: "rating" }
const like = (text?: string) => (text ? `%${text.replace(/[\\%_]/g, "\\$&")}%` : null)
export async function listStores({ name, email, address, sort, order, page, limit, userId }: StoreQuery) {
  const byName = like(name)
  const byEmail = like(email)
  const byAddress = like(address)
  const column = Prisma.raw(columns[sort])
  const direction = Prisma.raw(order === "desc" ? "DESC" : "ASC")
  const rows = await db.$queryRaw<Row[]>`
    SELECT s.id, s.name, s.email, s.address,
      ROUND(AVG(r.value), 1)::float8 AS rating,
      MAX(CASE WHEN r."userId" = ${userId ?? 0} THEN r.value END)::int AS "myRating",
      COUNT(*) OVER()::int AS total
    FROM "Store" s
    LEFT JOIN "Rating" r ON r."storeId" = s.id
    WHERE (${byName}::text IS NULL OR s.name ILIKE ${byName})
      AND (${byEmail}::text IS NULL OR s.email ILIKE ${byEmail})
      AND (${byAddress}::text IS NULL OR s.address ILIKE ${byAddress})
    GROUP BY s.id
    ORDER BY ${column} ${direction} NULLS LAST, s.id
    LIMIT ${limit} OFFSET ${(page - 1) * limit}`
  return { stores: rows.map(({ total, ...store }) => store), total: rows[0]?.total ?? 0 }
}
export async function rateStore(userId: number, storeId: number, value: number) {
  const store = await db.store.findUnique({ where: { id: storeId }, select: { id: true } })
  if (!store) throw fail(404, "store not found")
  try {
    return await db.rating.create({ data: { userId, storeId, value }, select: { storeId: true, value: true } })
  } catch (err) {
    if (prismaCode(err) === "P2002") throw fail(409, "you already rated this store")
    throw err
  }
}
