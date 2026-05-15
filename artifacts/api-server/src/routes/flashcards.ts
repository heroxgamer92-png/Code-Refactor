import { Router } from "express";
import { pool } from "@workspace/db";
import { requireAuth } from "../middlewares/auth";

const router = Router();

/* ── Decks ──────────────────────────────────────────────── */

router.get("/flashcards/decks", requireAuth, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT d.*, COUNT(c.id)::int AS card_count
     FROM flashcard_decks d
     LEFT JOIN flashcards c ON c.deck_id = d.id
     WHERE d.user_id = $1
     GROUP BY d.id
     ORDER BY d.created_at DESC`,
    [req.user!.userId],
  );
  return res.json(rows);
});

router.post("/flashcards/decks", requireAuth, async (req, res) => {
  const { title, description, topic, color = "gold" } = req.body ?? {};
  if (!title || typeof title !== "string" || title.trim().length < 1) {
    return res.status(400).json({ error: "title_required" });
  }
  const { rows } = await pool.query(
    `INSERT INTO flashcard_decks (user_id, title, description, topic, color)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [req.user!.userId, title.trim().slice(0, 200), description?.slice(0, 500) ?? null, topic?.slice(0, 100) ?? null, color],
  );
  await pool.query("UPDATE users SET xp = xp + 3 WHERE id = $1", [req.user!.userId]);
  return res.status(201).json(rows[0]);
});

router.delete("/flashcards/decks/:id", requireAuth, async (req, res) => {
  const { rowCount } = await pool.query(
    "DELETE FROM flashcard_decks WHERE id = $1 AND user_id = $2",
    [req.params.id, req.user!.userId],
  );
  if (!rowCount) return res.status(404).json({ error: "not_found" });
  return res.json({ ok: true });
});

/* ── Cards ──────────────────────────────────────────────── */

router.get("/flashcards/decks/:deckId/cards", requireAuth, async (req, res) => {
  const { rows: deck } = await pool.query(
    "SELECT id FROM flashcard_decks WHERE id = $1 AND user_id = $2",
    [req.params.deckId, req.user!.userId],
  );
  if (!deck.length) return res.status(404).json({ error: "deck_not_found" });
  const { rows } = await pool.query(
    "SELECT * FROM flashcards WHERE deck_id = $1 ORDER BY next_review ASC, created_at ASC",
    [req.params.deckId],
  );
  return res.json(rows);
});

router.post("/flashcards/decks/:deckId/cards", requireAuth, async (req, res) => {
  const { front, back, hint } = req.body ?? {};
  if (!front || !back) return res.status(400).json({ error: "front_and_back_required" });

  const { rows: deck } = await pool.query(
    "SELECT id FROM flashcard_decks WHERE id = $1 AND user_id = $2",
    [req.params.deckId, req.user!.userId],
  );
  if (!deck.length) return res.status(404).json({ error: "deck_not_found" });

  const { rows } = await pool.query(
    `INSERT INTO flashcards (deck_id, user_id, front, back, hint)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [req.params.deckId, req.user!.userId, String(front).slice(0, 1000), String(back).slice(0, 2000), hint?.slice(0, 500) ?? null],
  );
  await pool.query("UPDATE users SET xp = xp + 5 WHERE id = $1", [req.user!.userId]);
  return res.status(201).json(rows[0]);
});

router.post("/flashcards/bulk", requireAuth, async (req, res) => {
  const { deckId, cards } = req.body ?? {};
  if (!deckId || !Array.isArray(cards) || cards.length === 0) {
    return res.status(400).json({ error: "deck_id_and_cards_required" });
  }
  const { rows: deck } = await pool.query(
    "SELECT id FROM flashcard_decks WHERE id = $1 AND user_id = $2",
    [deckId, req.user!.userId],
  );
  if (!deck.length) return res.status(404).json({ error: "deck_not_found" });

  const safecards = (cards as Array<{ front: string; back: string; hint?: string }>).slice(0, 50);
  const values = safecards.map((_, i) => `($1, $2, $${i * 3 + 3}, $${i * 3 + 4}, $${i * 3 + 5})`).join(", ");
  const params: unknown[] = [deckId, req.user!.userId];
  for (const c of safecards) {
    params.push(String(c.front).slice(0, 1000), String(c.back).slice(0, 2000), c.hint?.slice(0, 500) ?? null);
  }
  const { rows } = await pool.query(
    `INSERT INTO flashcards (deck_id, user_id, front, back, hint) VALUES ${values} RETURNING *`,
    params,
  );
  const xp = Math.min(safecards.length * 5, 50);
  await pool.query("UPDATE users SET xp = xp + $1 WHERE id = $2", [xp, req.user!.userId]);
  return res.status(201).json(rows);
});

router.delete("/flashcards/cards/:id", requireAuth, async (req, res) => {
  const { rowCount } = await pool.query(
    "DELETE FROM flashcards WHERE id = $1 AND user_id = $2",
    [req.params.id, req.user!.userId],
  );
  if (!rowCount) return res.status(404).json({ error: "not_found" });
  return res.json({ ok: true });
});

/** POST /api/flashcards/cards/:id/review — update spaced repetition */
router.post("/flashcards/cards/:id/review", requireAuth, async (req, res) => {
  const { quality } = req.body ?? {}; // 0=hard, 1=good, 2=easy
  const q = Number(quality ?? 1);
  if (![0, 1, 2].includes(q)) return res.status(400).json({ error: "quality_must_be_0_1_or_2" });

  const { rows } = await pool.query(
    "SELECT * FROM flashcards WHERE id = $1 AND user_id = $2",
    [req.params.id, req.user!.userId],
  );
  if (!rows.length) return res.status(404).json({ error: "not_found" });
  const card = rows[0] as { ease_factor: number; interval_days: number; review_count: number };

  let ef = Number(card.ease_factor);
  let interval = Number(card.interval_days);
  const count = Number(card.review_count) + 1;

  if (q === 0) { interval = 1; ef = Math.max(1.3, ef - 0.15); }
  else if (q === 1) { interval = Math.ceil(interval * ef); }
  else { interval = Math.ceil(interval * ef * 1.3); ef = Math.min(3.0, ef + 0.1); }

  const nextReview = new Date(Date.now() + interval * 86400000).toISOString().split("T")[0];
  await pool.query(
    "UPDATE flashcards SET ease_factor=$1, interval_days=$2, next_review=$3, review_count=$4, difficulty=$5 WHERE id=$6",
    [ef, interval, nextReview, count, q === 0 ? 2 : q === 1 ? 1 : 0, req.params.id],
  );
  await pool.query("UPDATE users SET xp = xp + 2 WHERE id = $1", [req.user!.userId]);
  return res.json({ ok: true, nextReview, interval });
});

/* ── Due cards for review ───────────────────────────────── */
router.get("/flashcards/due", requireAuth, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT f.*, d.title AS deck_title, d.color AS deck_color
     FROM flashcards f JOIN flashcard_decks d ON f.deck_id = d.id
     WHERE f.user_id = $1 AND f.next_review <= CURRENT_DATE
     ORDER BY f.next_review ASC LIMIT 50`,
    [req.user!.userId],
  );
  return res.json(rows);
});

export default router;
