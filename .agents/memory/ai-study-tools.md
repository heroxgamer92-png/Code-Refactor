---
name: AI study tools
description: How the four premium AI study tools are wired and the conventions they share.
---

# AI study tools (StudyFlow, ExamPanic, StudyPlanner, StudyTwin)

All four were "coming soon" stubs and are now functional, premium-gated pages.
They share `artifacts/med-stride-hub/src/lib/ai/aiTools.ts` as the single source
of truth for talking to the AI backend.

## aiTools.ts helpers
- `aiGenerate(type, text, opts?)` → `POST /api/ai/generate`, returns the parsed
  `result` payload; throws `Error("connection")` / `Error("failed")`.
- `aiChatComplete(message, history?)` → accumulates the `POST /api/ai/chat` SSE
  stream into one string (for one-shot structured replies, e.g. a JSON plan).
- `parseJsonReply<T>(raw)` → JSON.parse, with a `{...}` brace-extraction fallback
  for noisy model output. Used by StudyPlanner.
- `recordQuizResult(...)` → `POST /api/learning/quiz-result`.
- `logLearningEvent(type, meta?)` → `POST /api/learning/event` (best-effort).
- `mcqCorrectIndex(q)` → resolves the correct option index.

## Conventions / gotchas
- **MCQ answer matching must tolerate model variance.** Models return the answer
  as a bare letter ("A"), a label ("A)"), or full option text. `mcqCorrectIndex`
  matches by leading label first, then by stripped option text (exact, then
  contains), returns -1 if no confident match. Never use naive `startsWith`.
  **Why:** naive matching silently mis-scored quizzes and showed `undefined`.
- **Streaming clients must check `resp.ok`** before reading the SSE body, else a
  401/429/500 JSON error gets fed to the SSE parser and surfaces as a blank reply.
- StudyTwin keeps its own inline SSE loop (it needs incremental UI updates);
  StudyPlanner uses `aiChatComplete` (one-shot). Same parsing shape in both.
- StudyTwin sets tutor behaviour via the FIRST user message (the `/api/ai/chat`
  system prompt is fixed server-side and cannot be overridden per call).
- StudyPlanner persists the last plan to `localStorage["zm_study_plan"]`.
- i18n lives in `src/lib/i18n/modules/study.ts`; en+ar parity is enforced by the
  translations test — keep keys in lockstep when editing either language.
