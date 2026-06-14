import { Router } from "express";
import { pool } from "@workspace/db";
import { requireAuth } from "../middlewares/auth";
import { requirePremium, getUserPremiumStatus } from "../lib/premium";

const router = Router();

/** Clamp a value to an integer within [min, max]. */
function clampInt(value: unknown, min: number, max: number, fallback = 0): number {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

function cleanTopic(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const t = value.trim().slice(0, 120);
  return t.length > 0 ? t : null;
}

/**
 * Upsert the daily performance snapshot for a user, incrementing the provided
 * deltas. One row per (user_id, date).
 */
async function bumpDailyPerformance(
  userId: number,
  deltas: {
    studyMinutes?: number;
    cardsReviewed?: number;
    quizzesTaken?: number;
    questionsAnswered?: number;
    questionsCorrect?: number;
    xpEarned?: number;
  },
): Promise<void> {
  await pool.query(
    `INSERT INTO user_performance
       (user_id, date, study_minutes, cards_reviewed, quizzes_taken, questions_answered, questions_correct, xp_earned)
     VALUES ($1, CURRENT_DATE, $2, $3, $4, $5, $6, $7)
     ON CONFLICT (user_id, date) DO UPDATE SET
       study_minutes = user_performance.study_minutes + EXCLUDED.study_minutes,
       cards_reviewed = user_performance.cards_reviewed + EXCLUDED.cards_reviewed,
       quizzes_taken = user_performance.quizzes_taken + EXCLUDED.quizzes_taken,
       questions_answered = user_performance.questions_answered + EXCLUDED.questions_answered,
       questions_correct = user_performance.questions_correct + EXCLUDED.questions_correct,
       xp_earned = user_performance.xp_earned + EXCLUDED.xp_earned`,
    [
      userId,
      deltas.studyMinutes ?? 0,
      deltas.cardsReviewed ?? 0,
      deltas.quizzesTaken ?? 0,
      deltas.questionsAnswered ?? 0,
      deltas.questionsCorrect ?? 0,
      deltas.xpEarned ?? 0,
    ],
  );
}

/**
 * Upsert running mastery for a topic. Mastery level tracks the cumulative
 * accuracy (0-100) across all attempts for that topic.
 */
async function bumpLearningProgress(
  userId: number,
  topic: string,
  attempted: number,
  correct: number,
  addSession: boolean,
): Promise<void> {
  await pool.query(
    `INSERT INTO learning_progress
       (user_id, topic, mastery_level, questions_attempted, questions_correct, sessions_count, last_studied_at, updated_at)
     VALUES ($1, $2,
       CASE WHEN $3 > 0 THEN ROUND($4::numeric / $3 * 100) ELSE 0 END,
       $3, $4, $5, now(), now())
     ON CONFLICT (user_id, topic) DO UPDATE SET
       questions_attempted = learning_progress.questions_attempted + EXCLUDED.questions_attempted,
       questions_correct = learning_progress.questions_correct + EXCLUDED.questions_correct,
       sessions_count = learning_progress.sessions_count + EXCLUDED.sessions_count,
       mastery_level = CASE
         WHEN (learning_progress.questions_attempted + EXCLUDED.questions_attempted) > 0
         THEN ROUND((learning_progress.questions_correct + EXCLUDED.questions_correct)::numeric
                    / (learning_progress.questions_attempted + EXCLUDED.questions_attempted) * 100)
         ELSE learning_progress.mastery_level END,
       last_studied_at = now(),
       updated_at = now()`,
    [userId, topic, attempted, correct, addSession ? 1 : 0],
  );
}

/**
 * POST /api/learning/quiz-result — record a completed quiz attempt.
 * Updates quiz_results, the daily performance snapshot, per-topic learning
 * progress, and awards a small amount of XP.
 */
router.post("/learning/quiz-result", requireAuth, async (req, res) => {
  try {
    const uid = req.user!.userId;
    const body = req.body ?? {};
    const totalQuestions = clampInt(body.totalQuestions, 0, 500);
    const correctAnswers = clampInt(body.correctAnswers, 0, totalQuestions);
    const durationSeconds = clampInt(body.durationSeconds, 0, 86_400);
    const scorePercent =
      totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    const topic = cleanTopic(body.topic);
    const quizType =
      typeof body.quizType === "string" ? body.quizType.trim().slice(0, 40) : "mcq";
    const quizId = Number.isFinite(Number(body.quizId)) ? Number(body.quizId) : null;
    const xpEarned = Math.min(correctAnswers, 25);

    const { rows } = await pool.query(
      `INSERT INTO quiz_results
         (user_id, quiz_id, topic, quiz_type, total_questions, correct_answers, score_percent, duration_seconds)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       RETURNING id, score_percent, created_at`,
      [uid, quizId, topic, quizType, totalQuestions, correctAnswers, scorePercent, durationSeconds],
    );

    await bumpDailyPerformance(uid, {
      quizzesTaken: 1,
      questionsAnswered: totalQuestions,
      questionsCorrect: correctAnswers,
      xpEarned,
    });

    if (topic) {
      await bumpLearningProgress(uid, topic, totalQuestions, correctAnswers, false);
    }
    if (xpEarned > 0) {
      await pool.query("UPDATE users SET xp = xp + $1 WHERE id = $2", [xpEarned, uid]);
    }

    return res.status(201).json({
      ok: true,
      id: rows[0].id,
      scorePercent,
      xpEarned,
    });
  } catch (err) {
    req.log.error({ err }, "quiz-result record error");
    return res.status(500).json({ error: "server_error" });
  }
});

/**
 * POST /api/learning/progress — explicitly record study progress on a topic
 * (used by the AI Study Flow when a study block completes).
 */
router.post("/learning/progress", requireAuth, async (req, res) => {
  try {
    const uid = req.user!.userId;
    const body = req.body ?? {};
    const topic = cleanTopic(body.topic);
    if (!topic) return res.status(400).json({ error: "topic_required" });
    const attempted = clampInt(body.questionsAttempted, 0, 500);
    const correct = clampInt(body.questionsCorrect, 0, attempted);
    const studyMinutes = clampInt(body.studyMinutes, 0, 600);

    await bumpLearningProgress(uid, topic, attempted, correct, true);
    if (studyMinutes > 0 || attempted > 0) {
      await bumpDailyPerformance(uid, {
        studyMinutes,
        questionsAnswered: attempted,
        questionsCorrect: correct,
      });
    }
    return res.status(201).json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "progress record error");
    return res.status(500).json({ error: "server_error" });
  }
});

/**
 * POST /api/learning/event — record a premium-analytics event such as a file
 * upload or AI tool usage. Recording is open to any authenticated user; the
 * aggregated profile that surfaces it is premium-gated.
 */
router.post("/learning/event", requireAuth, async (req, res) => {
  try {
    const uid = req.user!.userId;
    const body = req.body ?? {};
    const eventType =
      typeof body.eventType === "string" ? body.eventType.trim().slice(0, 60) : "";
    if (!eventType) return res.status(400).json({ error: "event_type_required" });
    const topic = cleanTopic(body.topic);
    const metadata =
      body.metadata && typeof body.metadata === "object" ? body.metadata : null;

    await pool.query(
      `INSERT INTO premium_analytics (user_id, event_type, topic, metadata)
       VALUES ($1, $2, $3, $4)`,
      [uid, eventType, topic, metadata ? JSON.stringify(metadata) : null],
    );
    return res.status(201).json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "learning event record error");
    return res.status(500).json({ error: "server_error" });
  }
});

/**
 * GET /api/learning/history — the signed-in user's recent study sessions
 * (completed quiz attempts). Available to all authenticated users so they can
 * revisit what they have studied. Optional `limit` query param (1-100).
 */
router.get("/learning/history", requireAuth, async (req, res) => {
  try {
    const uid = req.user!.userId;
    const limit = clampInt(req.query.limit, 1, 100, 30);
    const { rows } = await pool.query(
      `SELECT id, topic, quiz_type, total_questions, correct_answers,
              score_percent, duration_seconds, created_at
       FROM quiz_results
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT $2`,
      [uid, limit],
    );
    const sessions = rows.map((r) => ({
      id: r.id,
      topic: r.topic as string | null,
      quizType: r.quiz_type as string,
      totalQuestions: Number(r.total_questions),
      correctAnswers: Number(r.correct_answers),
      scorePercent: Number(r.score_percent),
      durationSeconds: Number(r.duration_seconds ?? 0),
      createdAt: r.created_at,
    }));
    return res.json({ sessions });
  } catch (err) {
    req.log.error({ err }, "learning history error");
    return res.status(500).json({ error: "server_error" });
  }
});

/**
 * GET /api/learning/profile — premium-gated aggregated study profile.
 * Returns sessions completed, files uploaded, quiz performance, mastery by
 * topic, and a 30-day progress-over-time series.
 */
router.get("/learning/profile", requireAuth, requirePremium, async (req, res) => {
  try {
    const uid = req.user!.userId;
    const [
      sessions,
      quizzes,
      events,
      topics,
      timeline,
      recentQuizzes,
    ] = await Promise.all([
      pool.query(
        `SELECT COUNT(*) AS sessions_completed,
                COALESCE(SUM(duration_minutes), 0) AS total_minutes,
                COALESCE(SUM(cards_reviewed), 0) AS total_cards
         FROM study_sessions WHERE user_id = $1`,
        [uid],
      ),
      pool.query(
        `SELECT COUNT(*) AS quizzes_taken,
                COALESCE(SUM(total_questions), 0) AS total_questions,
                COALESCE(SUM(correct_answers), 0) AS total_correct,
                COALESCE(ROUND(AVG(score_percent)), 0) AS avg_score,
                COALESCE(MAX(score_percent), 0) AS best_score
         FROM quiz_results WHERE user_id = $1`,
        [uid],
      ),
      pool.query(
        `SELECT event_type, COUNT(*) AS count
         FROM premium_analytics WHERE user_id = $1
         GROUP BY event_type`,
        [uid],
      ),
      pool.query(
        `SELECT topic, mastery_level, questions_attempted, questions_correct, sessions_count, last_studied_at
         FROM learning_progress WHERE user_id = $1
         ORDER BY mastery_level DESC, questions_attempted DESC
         LIMIT 12`,
        [uid],
      ),
      pool.query(
        `SELECT to_char(date, 'YYYY-MM-DD') AS date,
                study_minutes, cards_reviewed, quizzes_taken,
                questions_answered, questions_correct, xp_earned
         FROM user_performance
         WHERE user_id = $1 AND date >= CURRENT_DATE - INTERVAL '29 days'
         ORDER BY date ASC`,
        [uid],
      ),
      pool.query(
        `SELECT id, topic, quiz_type, total_questions, correct_answers, score_percent, created_at
         FROM quiz_results WHERE user_id = $1
         ORDER BY created_at DESC LIMIT 8`,
        [uid],
      ),
    ]);

    const eventCounts: Record<string, number> = {};
    for (const row of events.rows as Array<{ event_type: string; count: string }>) {
      eventCounts[row.event_type] = Number(row.count);
    }

    return res.json({
      sessions: {
        completed: Number(sessions.rows[0].sessions_completed),
        totalMinutes: Number(sessions.rows[0].total_minutes),
        totalCards: Number(sessions.rows[0].total_cards),
      },
      quizzes: {
        taken: Number(quizzes.rows[0].quizzes_taken),
        totalQuestions: Number(quizzes.rows[0].total_questions),
        totalCorrect: Number(quizzes.rows[0].total_correct),
        avgScore: Number(quizzes.rows[0].avg_score),
        bestScore: Number(quizzes.rows[0].best_score),
      },
      filesUploaded: eventCounts["file_uploaded"] ?? 0,
      eventCounts,
      topics: (topics.rows as Array<Record<string, unknown>>).map((t) => ({
        topic: t.topic,
        masteryLevel: Number(t.mastery_level),
        questionsAttempted: Number(t.questions_attempted),
        questionsCorrect: Number(t.questions_correct),
        sessionsCount: Number(t.sessions_count),
        lastStudiedAt: t.last_studied_at,
      })),
      timeline: (timeline.rows as Array<Record<string, unknown>>).map((d) => ({
        date: d.date,
        studyMinutes: Number(d.study_minutes),
        cardsReviewed: Number(d.cards_reviewed),
        quizzesTaken: Number(d.quizzes_taken),
        questionsAnswered: Number(d.questions_answered),
        questionsCorrect: Number(d.questions_correct),
        xpEarned: Number(d.xp_earned),
      })),
      recentQuizzes: (recentQuizzes.rows as Array<Record<string, unknown>>).map((q) => ({
        id: Number(q.id),
        topic: q.topic,
        quizType: q.quiz_type,
        totalQuestions: Number(q.total_questions),
        correctAnswers: Number(q.correct_answers),
        scorePercent: Number(q.score_percent),
        createdAt: q.created_at,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "learning profile error");
    return res.status(500).json({ error: "server_error" });
  }
});

/**
 * GET /api/learning/profile-status — lightweight premium check the frontend can
 * use to decide whether to show the upgrade state without triggering a 403.
 */
router.get("/learning/profile-status", requireAuth, async (req, res) => {
  try {
    const status = await getUserPremiumStatus(req.user!.userId);
    return res.json({ isPremium: status.isPremium, plan: status.plan });
  } catch (err) {
    req.log.error({ err }, "profile-status error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
