---
name: Premium & Coupon System
description: DB schema, API routes, and frontend for premium plans and discount codes.
---

## DB additions (run via raw SQL, not Drizzle push)
- `users.premium_plan VARCHAR(20)` — null / monthly / yearly / lifetime
- `users.premium_expires_at TIMESTAMP`
- `discount_codes` table: id, code, discount_percent, plan (always 'monthly'), used_by (FK users.id), used_at, created_at

## Coupon format
`EASYA{percent}{6-char uppercase hex}` e.g. `EASYA504F2A` — generated via `crypto.randomBytes(3).toString('hex').toUpperCase()`.

## API routes
- `POST /api/auth/apply-coupon` (requireAuth) — validates code, marks used_by + used_at
- `GET /api/admin/coupons` — list all codes with used_by_email
- `POST /api/admin/coupons/generate` — generate new code with discount_percent
- `POST /api/admin/users/:id/set-premium` — manually set plan (monthly/yearly/lifetime/none)

## Owner premium
Owner (`heroxgamer92@gmail.com`, role='owner') is treated as lifetime premium by checking `user.role === 'owner'` on the frontend. No DB entry needed.

**Why:** Coupons are monthly-only by design (to prevent abuse on the cheaper yearly plan).
