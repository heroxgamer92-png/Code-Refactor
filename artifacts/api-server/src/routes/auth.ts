import { Router } from "express";
import bcrypt from "bcryptjs";
import { pool } from "@workspace/db";
import { signToken, OWNER_EMAIL, requireAuth, type AuthPayload } from "../middlewares/auth";

const router = Router();
const SALT = 12;

function isValidEmail(e: string) { return /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(e); }
function isValidName(n: string) { return n.trim().length >= 2 && n.trim().length <= 80; }
function isValidPassword(p: string) { return p.length >= 6 && p.length <= 128; }

async function updateStreak(userId: number, log: { warn: (obj: Record<string, unknown>, msg?: string) => void }): Promise<void> {
  try {
    const { rows } = await pool.query(
      "SELECT streak, last_streak_date FROM users WHERE id = $1",
      [userId],
    );
    if (!rows[0]) return;
    const today = new Date().toISOString().split("T")[0];
    const lastDate = rows[0].last_streak_date
      ? new Date(rows[0].last_streak_date).toISOString().split("T")[0]
      : null;

    if (lastDate === today) return; // Already counted today
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    const newStreak = lastDate === yesterday ? (rows[0].streak ?? 0) + 1 : 1;
    await pool.query(
      "UPDATE users SET streak = $1, last_streak_date = $2, xp = xp + 10, last_login = NOW() WHERE id = $3",
      [newStreak, today, userId],
    );
  } catch (err) {
    log.warn({ err }, "Streak update failed");
  }
}

/** Ensure the platform owner always has the owner role + lifetime premium. */
async function ensureOwnerPrivileges(userId: number, email: string): Promise<void> {
  if (email !== OWNER_EMAIL) return;
  try {
    await pool.query(
      `UPDATE users
         SET role = 'owner',
             premium_plan = 'lifetime',
             premium_expires_at = NULL
       WHERE id = $1`,
      [userId],
    );
  } catch {
    // Non-fatal: owner privileges are also derived from email at token time.
  }
}

function buildToken(row: Record<string, unknown>): string {
  const payload: AuthPayload = {
    userId: Number(row.id),
    email: String(row.email),
    role: row.email === OWNER_EMAIL ? "owner" : "user",
    name: String(row.name),
    xp: Number(row.xp ?? 0),
    level: Number(row.level ?? 1),
    streak: Number(row.streak ?? 0),
  };
  return signToken(payload);
}

/** POST /api/auth/register */
router.post("/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};
    if (!isValidName(name ?? "")) return res.status(400).json({ error: "name_invalid" });
    if (!isValidEmail(email ?? "")) return res.status(400).json({ error: "email_invalid" });
    if (!isValidPassword(password ?? "")) return res.status(400).json({ error: "password_invalid", detail: "Password must be 6–128 chars" });

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanName = String(name).trim();

    const exists = await pool.query("SELECT id FROM users WHERE email = $1", [cleanEmail]);
    if (exists.rows.length > 0) return res.status(409).json({ error: "email_taken" });

    const hash = await bcrypt.hash(String(password), SALT);
    const role = cleanEmail === OWNER_EMAIL ? "owner" : "user";

    const premiumPlan = cleanEmail === OWNER_EMAIL ? "lifetime" : null;

    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash, role, premium_plan, last_login)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING id, name, email, role, xp, level, streak, premium_plan, premium_expires_at`,
      [cleanName, cleanEmail, hash, role, premiumPlan],
    );
    const user = rows[0] as Record<string, unknown>;
    const token = buildToken(user);

    req.log.info({ email: cleanEmail, role }, "User registered");
    return res.status(201).json({ token, user: { ...user, isNew: true } });
  } catch (err) {
    req.log.error({ err }, "Register error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** POST /api/auth/login */
router.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email ?? "")) return res.status(400).json({ error: "email_invalid" });
    if (!password || typeof password !== "string") return res.status(400).json({ error: "password_required" });

    const cleanEmail = String(email).trim().toLowerCase();
    const { rows } = await pool.query(
      "SELECT id, name, email, password_hash, role, xp, level, streak FROM users WHERE email = $1",
      [cleanEmail],
    );
    if (rows.length === 0) return res.status(401).json({ error: "invalid_credentials" });

    const user = rows[0] as Record<string, unknown>;
    const valid = await bcrypt.compare(String(password), String(user.password_hash));
    if (!valid) return res.status(401).json({ error: "invalid_credentials" });

    await updateStreak(Number(user.id), req.log);
    await ensureOwnerPrivileges(Number(user.id), cleanEmail);

    // Re-fetch updated row
    const { rows: updated } = await pool.query(
      "SELECT id, name, email, role, xp, level, streak, premium_plan, premium_expires_at FROM users WHERE id = $1",
      [user.id],
    );
    const fresh = updated[0] as Record<string, unknown>;
    const token = buildToken(fresh);

    req.log.info({ email: cleanEmail }, "User login");
    return res.json({ token, user: { ...fresh, isNew: false } });
  } catch (err) {
    req.log.error({ err }, "Login error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** GET /api/auth/me */
router.get("/auth/me", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, name, email, role, xp, level, streak, bio, avatar_url, created_at, last_login, premium_plan, premium_expires_at FROM users WHERE id = $1",
      [req.user!.userId],
    );
    if (rows.length === 0) return res.status(404).json({ error: "user_not_found" });
    return res.json(rows[0]);
  } catch (err) {
    req.log.error({ err }, "Auth/me error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** POST /api/auth/logout — server-side is a no-op; client discards token */
router.post("/auth/logout", requireAuth, (_req, res) => {
  return res.json({ ok: true });
});

/** POST /api/auth/apply-coupon */
router.post("/auth/apply-coupon", requireAuth, async (req, res) => {
  const { code } = req.body ?? {};
  if (!code || typeof code !== "string") {
    return res.status(400).json({ error: "code_required" });
  }
  const clean = code.trim().toUpperCase();
  try {
    const { rows } = await pool.query(
      "SELECT id, discount_percent, plan, used_by FROM discount_codes WHERE code = $1",
      [clean],
    );
    if (rows.length === 0) return res.status(404).json({ error: "invalid_code" });
    const coupon = rows[0] as { id: number; discount_percent: number; plan: string; used_by: number | null };
    if (coupon.used_by !== null) return res.status(409).json({ error: "code_already_used" });

    await pool.query(
      "UPDATE discount_codes SET used_by = $1, used_at = NOW() WHERE id = $2",
      [req.user!.userId, coupon.id],
    );

    return res.json({
      ok: true,
      code: clean,
      discount_percent: coupon.discount_percent,
      plan: coupon.plan,
    });
  } catch (err) {
    req.log.error({ err }, "Apply coupon error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
