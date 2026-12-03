# roxiler_oa
Store rating app. Users rate stores from 1 to 5 and one login serves three roles: admin, normal user and store owner. The api is done, the web app comes next.

## Tech stack
- Express 5 and TypeScript: the api, run with bun
- Prisma 7 and Postgres on Neon: the data
- JWT in an httpOnly cookie and argon2id: auth
- React with Vite: the web app, next stage

## Architecture

```mermaid
flowchart LR
    web ==> api ==> postgres
```

## Quick start

Fill `DB_URL` with the Neon direct connection (not the pooled one) and `JWTKEY` with `openssl rand -base64 32`.

```bash
pnpm i && cp api/.env.example api/.env
```

```bash
cd api && pnpm generate && pnpm migrate --name init && pnpm seed
```

```bash
cd api && pnpm dev
```

Seeded logins all use the password `Roxiler@123`: `admin@example.com`, `owner1@example.com`, `owner2@example.com`, `user1@example.com`, `user2@example.com`.

## Api

```text
POST   /auth/signup            normal user signup
POST   /auth/login             all roles
POST   /auth/logout
GET    /auth/me
PATCH  /auth/password          all roles

GET    /admin/stats            users, stores, ratings totals
GET    /admin/users            filter name email address role, sort, page
GET    /admin/users/:id        owner details include the store rating
POST   /admin/users            add admin, normal user or store owner
GET    /admin/stores           filter name email address, sort incl. rating
POST   /admin/stores           needs the id of an existing store owner

GET    /stores                 normal user: search name address, sort, myRating
POST   /stores/:id/ratings     value 1 to 5, one rating per store

GET    /owner/dashboard        average rating and the users who rated
```

List routes take `sort`, `order` (asc or desc), `page` and `limit`.

Thanks for taking the time to review this.
