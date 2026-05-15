# zIAd's MED — AI-Powered Medical SaaS Platform

A complete AI-powered medical learning platform for medical students. Built as a full-stack SaaS with authentication, AI study tools, flashcards, forum, and gamification.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000 / 8080 in prod)
- `pnpm --filter @workspace/med-stride-hub run dev` — run the frontend (Vite)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Wouter + Tailwind v4
- API: Express 5 + Drizzle ORM + PostgreSQL
- Auth: bcryptjs + JSON Web Tokens (30-day expiry, localStorage: `zm_auth_token`)
- AI: OpenAI via Replit AI integration (`AI_INTEGRATIONS_OPENAI_BASE_URL` / `AI_INTEGRATIONS_OPENAI_API_KEY`)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/api-server/src/routes/` — all API routes
  - `auth.ts` — register, login, logout, me
  - `ai.ts` — AI chat (SSE streaming), question/flashcard generation
  - `flashcards.ts` — flashcard decks + cards CRUD + spaced repetition
  - `forum.ts` — posts, replies, upvotes
  - `user.ts` — dashboard stats, profile, study sessions, admin users
  - `admin.ts` — hidden admin panel routes (analytics, contacts)
- `artifacts/api-server/src/middlewares/auth.ts` — JWT middleware, owner detection
- `artifacts/med-stride-hub/src/lib/auth/AuthContext.tsx` — auth state (login/register/logout)
- `artifacts/med-stride-hub/src/pages/` — all frontend pages
- `artifacts/med-stride-hub/src/components/` — shared UI components

## Authentication

- JWT stored in `localStorage` as `zm_auth_token`
- Secret: `JWT_SECRET` env var (fallback: `zm_jwt_2026_medical_secret_key`)
- Owner email: `heroxgamer92@gmail.com` → role `'owner'`
- Welcome popup: new users → Arabic message; owner login → special Arabic owner message
- Protected routes use `ProtectedRoute` component which redirects to `/login`

## Platform Features

- **Auth System** — Sign up, login, JWT sessions, welcome popups (Arabic)
- **Student Dashboard** — XP, levels, streaks, stats, quick access
- **AI Study Assistant** — Streaming chat with gpt-5-mini, 5 study modes
- **AI Tools** — Generate MCQs, True/False, flashcards, clinical cases, essays, summaries
- **Flashcards** — Create decks, spaced repetition review (Hard/Good/Easy)
- **Focus Mode** — Pomodoro timer (25/5/15 min) with fullscreen zen mode
- **Community Forum** — Posts, replies, upvotes, tag filtering
- **Gamification** — XP (register, review, chat, post), levels, daily streaks, badges
- **Admin Dashboard** — `/zm-admin` (password: `zm_admin_2026`), owner-only user management
- **Bilingual** — English + Arabic (RTL), language persistence

## Database Tables

`users`, `flashcard_decks`, `flashcards`, `forum_posts`, `forum_replies`,
`study_sessions`, `user_achievements`, `saved_quizzes`, `analytics_events`, `admin_sessions`

## Architecture Decisions

- Stateless JWT (no server-side session table) — logout via localStorage.removeItem
- SSE (Server-Sent Events) for AI streaming — no WebSocket complexity needed
- Spaced repetition based on SM-2 algorithm (ease_factor, interval_days)
- Owner detection is email-based at auth time, baked into JWT role claim
- esbuild for production bundle (no tsc emit), tsc only for type-checking

## User Preferences

- Owner email: `heroxgamer92@gmail.com`
- Admin dashboard password: `zm_admin_2026` (set via `ADMIN_PASSWORD` env)
- Contact emails go to: `heroxgamer92@gmail.com` (needs `GMAIL_APP_PASSWORD` env)
- AI model: `gpt-5-mini` for cost efficiency
- Theme: white/cream background + elegant soft gold accents

## Gotchas

- Use `bcryptjs` (not `bcrypt`) — avoids native build script issues in Replit
- AI streaming uses SSE via `fetch` + `ReadableStream` on the frontend (not EventSource — doesn't support POST)
- Forum page is public (readable without auth); creating posts requires auth
- Admin user management at `GET /api/admin/users` requires owner JWT (not admin session token)
- Run `pnpm --filter @workspace/db run push` after adding new columns to Drizzle schema
