import { Router } from "express";
import { pool } from "@workspace/db";
import { requireAuth, requireOwner, OWNER_EMAIL } from "../middlewares/auth";

const router = Router();

/** GET /api/user/dashboard */
router.get("/user/dashboard", requireAuth, async (req, res) => {
  try {
    const uid = req.user!.userId;
    const [userRow, decks, dueCards, posts, sessions, achievements] = await Promise.all([
      pool.query("SELECT id,name,email,role,xp,level,streak,bio,avatar_url,created_at,last_login,premium_plan,premium_expires_at FROM users WHERE id=$1", [uid]),
      pool.query("SELECT COUNT(*) AS count FROM flashcard_decks WHERE user_id=$1", [uid]),
      pool.query("SELECT COUNT(*) AS count FROM flashcards WHERE user_id=$1 AND next_review <= CURRENT_DATE", [uid]),
      pool.query("SELECT COUNT(*) AS count FROM forum_posts WHERE user_id=$1", [uid]),
      pool.query("SELECT SUM(duration_minutes) AS total_minutes, SUM(cards_reviewed) AS total_cards, SUM(xp_earned) AS total_xp FROM study_sessions WHERE user_id=$1", [uid]),
      pool.query("SELECT badge_id, achieved_at FROM user_achievements WHERE user_id=$1 ORDER BY achieved_at DESC LIMIT 10", [uid]),
    ]);

    const user = userRow.rows[0] as Record<string, unknown>;
    const xp = Number(user.xp ?? 0);
    const level = Number(user.level ?? 1);
    const xpForNext = level * 100;
    const xpProgress = Math.min(Math.round((xp % 100) / 100 * 100), 100);

    return res.json({
      user,
      stats: {
        decks: Number(decks.rows[0].count),
        dueCards: Number(dueCards.rows[0].count),
        posts: Number(posts.rows[0].count),
        totalStudyMinutes: Number(sessions.rows[0]?.total_minutes ?? 0),
        totalCardsReviewed: Number(sessions.rows[0]?.total_cards ?? 0),
        xp, level, xpProgress, xpForNext,
        streak: Number(user.streak ?? 0),
      },
      achievements: achievements.rows,
    });
  } catch (err) {
    req.log.error({ err }, "Dashboard error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** PUT /api/user/profile */
router.put("/user/profile", requireAuth, async (req, res) => {
  const { name, bio } = req.body ?? {};
  const updates: string[] = [];
  const params: unknown[] = [];

  if (name && typeof name === "string" && name.trim().length >= 2) {
    params.push(name.trim().slice(0, 80));
    updates.push(`name = $${params.length}`);
  }
  if (typeof bio === "string") {
    params.push(bio.slice(0, 500));
    updates.push(`bio = $${params.length}`);
  }

  if (updates.length === 0) return res.status(400).json({ error: "nothing_to_update" });
  params.push(req.user!.userId);
  const { rows } = await pool.query(
    `UPDATE users SET ${updates.join(", ")} WHERE id = $${params.length} RETURNING id,name,email,bio,role,xp,level,streak`,
    params,
  );
  return res.json(rows[0]);
});

/** POST /api/user/avatar */
router.post("/user/avatar", requireAuth, async (req, res) => {
  const { avatar } = req.body ?? {};
  if (!avatar || typeof avatar !== "string") {
    return res.status(400).json({ error: "avatar_required" });
  }
  if (!avatar.startsWith("data:image/") || !avatar.includes(";base64,")) {
    return res.status(400).json({ error: "invalid_format — must be a data URL" });
  }
  if (avatar.length > 320_000) {
    return res.status(400).json({ error: "image_too_large — max ~200KB after compression" });
  }
  try {
    await pool.query("UPDATE users SET avatar_url = $1 WHERE id = $2", [avatar, req.user!.userId]);
    return res.json({ ok: true, avatar_url: avatar });
  } catch (err) {
    req.log.error({ err }, "Avatar upload error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** DELETE /api/user/avatar */
router.delete("/user/avatar", requireAuth, async (req, res) => {
  try {
    await pool.query("UPDATE users SET avatar_url = NULL WHERE id = $1", [req.user!.userId]);
    return res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Avatar delete error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** POST /api/user/study-session — log a study session */
router.post("/user/study-session", requireAuth, async (req, res) => {
  const { sessionType = "general", durationMinutes = 0, cardsReviewed = 0 } = req.body ?? {};
  const xpEarned = Math.min(Math.floor(Number(durationMinutes) / 5), 20);
  await pool.query(
    "INSERT INTO study_sessions (user_id, session_type, duration_minutes, cards_reviewed, xp_earned) VALUES ($1,$2,$3,$4,$5)",
    [req.user!.userId, sessionType, Math.min(Number(durationMinutes), 300), Math.min(Number(cardsReviewed), 500), xpEarned],
  );
  if (xpEarned > 0) await pool.query("UPDATE users SET xp = xp + $1 WHERE id = $2", [xpEarned, req.user!.userId]);
  return res.status(201).json({ ok: true, xpEarned });
});

/** GET /api/admin/users — owner only */
router.get("/admin/users", requireAuth, requireOwner, async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page ?? 1), 1);
    const limit = 20;
    const offset = (page - 1) * limit;
    const { rows } = await pool.query(
      `SELECT id, name, email, role, xp, level, streak, created_at, last_login
       FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset],
    );
    const { rows: total } = await pool.query("SELECT COUNT(*) AS count FROM users");
    return res.json({ users: rows, total: Number(total[0].count), page });
  } catch (err) {
    req.log.error({ err }, "Admin users error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
