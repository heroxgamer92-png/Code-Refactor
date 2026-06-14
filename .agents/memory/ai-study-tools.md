---
name: AI study tools
description: Conventions and non-obvious decisions shared by the AI study tools and study-session history.
---

# AI study tools — durable conventions

The premium AI study tools (StudyFlow, ExamPanic, StudyPlanner, StudyTwin) plus
study-session history all route through `med-stride-hub/src/lib/ai/aiTools.ts`,
the single client for the AI/learning backend. Grep that file for the current
helper list — only the non-obvious rules live here.

## Decisions / gotchas
- **MCQ answer matching must tolerate model variance.** Models return the answer
  as a bare letter ("A"), a label ("A)"), or full option text. Match by leading
  label first, then by stripped option text (exact, then contains); return -1 if
  no confident match. **Why:** naive `startsWith` silently mis-scored quizzes and
  rendered `undefined`.
- **Streaming clients must check `resp.ok` before reading the SSE body.** Otherwise
  a 401/429/500 JSON error is fed to the SSE parser and surfaces as a blank reply.
- **StudyTwin sets tutor behaviour via the FIRST user message** — the `/api/ai/chat`
  system prompt is fixed server-side and cannot be overridden per call.
- **One-shot vs incremental:** StudyPlanner uses `aiChatComplete` (accumulate SSE
  to one string, then `parseJsonReply` with brace-extraction fallback for noisy
  output); StudyTwin keeps an inline SSE loop for incremental UI updates.
- **Per-user learning data is scoped server-side.** Endpoints under
  `/api/learning/*` derive the user from the JWT (`WHERE user_id = $1`); never
  trust a client-supplied user id. `/learning/history` is auth-only (not premium);
  `/learning/profile` is premium-gated.
- **i18n parity is enforced by the translations test** — when editing one language
  in `src/lib/i18n/modules/*`, keep the other in lockstep or the test fails.
