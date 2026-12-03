import { hash } from "@node-rs/argon2"
import type { Role } from "@/generated/prisma/client"
import { db } from "@/infra/db"
const password = await hash("Roxiler@123")
const upsertUser = (name: string, email: string, role: Role, address: string) => db.user.upsert({ where: { email }, update: {}, create: { name, email, role, address, password } })
const upsertStore = (name: string, email: string, address: string, ownerId: number) => db.store.upsert({ where: { email }, update: {}, create: { name, email, address, ownerId } })
const rate = (userId: number, storeId: number, value: number) => db.rating.upsert({ where: { userId_storeId: { userId, storeId } }, update: {}, create: { userId, storeId, value } })
const [, owner1, owner2, rohan, meera] = await Promise.all([
  upsertUser("Roxiler System Administrator", "admin@example.com", "ADMIN", "12 Admin Street, Chandigarh"),
  upsertUser("Priya Nair Green Leaf Owner", "owner1@example.com", "OWNER", "8 Market Road, Chandigarh"),
  upsertUser("Karan Shah Blue Harbor Owner", "owner2@example.com", "OWNER", "21 Lake View, Mohali"),
  upsertUser("Rohan Verma Normal User Account", "user1@example.com", "USER", "45 Sector 17, Chandigarh"),
  upsertUser("Meera Iyer Normal User Account", "user2@example.com", "USER", "9 Phase 5, Mohali"),
])
const [leaf, harbor] = await Promise.all([
  upsertStore("Green Leaf Grocery Mart Downtown", "greenleaf@example.com", "8 Market Road, Chandigarh", owner1.id),
  upsertStore("Blue Harbor Electronics Store", "blueharbor@example.com", "21 Lake View, Mohali", owner2.id),
])
await Promise.all([rate(rohan.id, leaf.id, 5), rate(rohan.id, harbor.id, 3), rate(meera.id, leaf.id, 4)])
await db.$disconnect()
console.log("seeded, every login uses the password Roxiler@123")
