---
name: Learning analytics layer
description: How the study-analytics data layer is recorded and aggregated, and how downstream features should write into it.
---

# Learning analytics & Study Profile

The analytics layer powers the premium-gated Study Profile page and is the write
target for AI Study Flow and other study features.

## Tables (Drizzle schema in `lib/db`)
- `quiz_results` — one row per completed quiz attempt.
- `learning_progress` — per-topic running mastery, **unique (user_id, topic)**; mastery_level is cumulative accuracy (correct/attempted*100), recomputed on every upsert.
- `user_performance` — daily snapshot, **unique (user_id, date)**; deltas are summed via `ON CONFLICT ... DO UPDATE SET col = col + EXCLUDED.col`.
- `premium_analytics` — generic event log (`event_type` + jsonb `metadata`); `event_type = 'file_uploaded'` is what the profile counts as "files uploaded".
- `study_sessions` extended with `topic` + `accuracy_percent`.

**Why:** task envs have isolated local DBs; only code merges, and post-merge runs
`drizzle push`. So new tables MUST live in the Drizzle schema (raw SQL alone would
not propagate to other envs / production). All pre-existing tables were declared in
`schema/existing.ts` exactly as they exist so push stays additive and never prompts
for data loss.

## How downstream features write into it
Hit the authenticated endpoints (don't write tables directly):
- `POST /api/learning/quiz-result` — records attempt, bumps daily snapshot + topic mastery, awards XP (capped).
- `POST /api/learning/progress` — `{ topic, questionsAttempted, questionsCorrect, studyMinutes }`; counts a session for the topic.
- `POST /api/learning/event` — `{ eventType, topic?, metadata? }`; use `eventType: "file_uploaded"` for upload tracking.
- `GET /api/learning/profile` — premium-gated aggregation (requireAuth + requirePremium → 403 `premium_required`).
- `GET /api/learning/profile-status` — lightweight `{ isPremium, plan }` (no 403).

## Gating
Profile is gated server-side via `requirePremium` (reads DB, not the JWT claim), so
granting premium in the DB immediately unlocks it for an existing token. Frontend
gates the UI on `useAuth().isPremium` and also tolerates a 403 fallback.
