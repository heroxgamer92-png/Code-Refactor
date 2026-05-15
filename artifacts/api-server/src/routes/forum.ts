import { Router } from "express";
import { pool } from "@workspace/db";
import { requireAuth, optionalAuth } from "../middlewares/auth";

const router = Router();

/* ── Posts ──────────────────────────────────────────────── */

router.get("/forum", optionalAuth, async (req, res) => {
  const page = Math.max(Number(req.query.page ?? 1), 1);
  const limit = 20;
  const offset = (page - 1) * limit;
  const tag = req.query.tag ? String(req.query.tag) : null;

  const whereClause = tag ? "WHERE p.tags ILIKE $3" : "";
  const params: unknown[] = [limit, offset];
  if (tag) params.push(`%${tag}%`);

  const { rows } = await pool.query(
    `SELECT p.id, p.title, p.content, p.tags, p.upvotes, p.reply_count, p.is_pinned, p.created_at,
            u.name AS author_name, u.email AS author_email, u.role AS author_role
     FROM forum_posts p JOIN users u ON p.user_id = u.id
     ${whereClause}
     ORDER BY p.is_pinned DESC, p.created_at DESC
     LIMIT $1 OFFSET $2`,
    params,
  );
  const { rows: total } = await pool.query("SELECT COUNT(*) AS count FROM forum_posts");
  return res.json({ posts: rows, total: Number(total[0].count), page, pages: Math.ceil(Number(total[0].count) / limit) });
});

router.post("/forum", requireAuth, async (req, res) => {
  const { title, content, tags } = req.body ?? {};
  if (!title || typeof title !== "string" || title.trim().length < 5) {
    return res.status(400).json({ error: "title_too_short" });
  }
  if (!content || typeof content !== "string" || content.trim().length < 10) {
    return res.status(400).json({ error: "content_too_short" });
  }
  const { rows } = await pool.query(
    `INSERT INTO forum_posts (user_id, title, content, tags)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [req.user!.userId, title.trim().slice(0, 300), content.trim().slice(0, 10000), typeof tags === "string" ? tags.slice(0, 200) : null],
  );
  await pool.query("UPDATE users SET xp = xp + 8 WHERE id = $1", [req.user!.userId]);
  return res.status(201).json(rows[0]);
});

router.get("/forum/:id", optionalAuth, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT p.*, u.name AS author_name, u.role AS author_role
     FROM forum_posts p JOIN users u ON p.user_id = u.id
     WHERE p.id = $1`,
    [req.params.id],
  );
  if (!rows.length) return res.status(404).json({ error: "not_found" });
  const { rows: replies } = await pool.query(
    `SELECT r.*, u.name AS author_name, u.role AS author_role
     FROM forum_replies r JOIN users u ON r.user_id = u.id
     WHERE r.post_id = $1 ORDER BY r.created_at ASC`,
    [req.params.id],
  );
  return res.json({ post: rows[0], replies });
});

router.post("/forum/:id/replies", requireAuth, async (req, res) => {
  const { content } = req.body ?? {};
  if (!content || typeof content !== "string" || content.trim().length < 2) {
    return res.status(400).json({ error: "content_required" });
  }
  const { rows: post } = await pool.query("SELECT id FROM forum_posts WHERE id = $1", [req.params.id]);
  if (!post.length) return res.status(404).json({ error: "post_not_found" });

  const { rows } = await pool.query(
    "INSERT INTO forum_replies (post_id, user_id, content) VALUES ($1, $2, $3) RETURNING *",
    [req.params.id, req.user!.userId, content.trim().slice(0, 5000)],
  );
  await pool.query("UPDATE forum_posts SET reply_count = reply_count + 1 WHERE id = $1", [req.params.id]);
  await pool.query("UPDATE users SET xp = xp + 5 WHERE id = $1", [req.user!.userId]);
  return res.status(201).json(rows[0]);
});

router.post("/forum/:id/upvote", requireAuth, async (req, res) => {
  await pool.query("UPDATE forum_posts SET upvotes = upvotes + 1 WHERE id = $1", [req.params.id]);
  return res.json({ ok: true });
});

export default router;
