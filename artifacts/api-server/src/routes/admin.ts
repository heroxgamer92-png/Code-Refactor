import { Router } from "express";
import { pool } from "@workspace/db";
import { buildCouponCode, isValidDiscountPercent, computeExpiry } from "@workspace/premium";
import { verifyToken } from "../middlewares/auth";
import crypto from "crypto";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "heroxhero92";

async function requireAdmin(
  req: import("express").Request,
  res: import("express").Response,
  next: import("express").NextFunction,
) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "unauthorized" });
  }
  const token = auth.slice(7);

  /* Option 1: valid user JWT with owner role (auto-access for owner) */
  const userPayload = verifyToken(token);
  if (userPayload?.role === "owner") return next();

  /* Option 2: valid admin session token */
  try {
    const { rows } = await pool.query(
      "SELECT id FROM admin_sessions WHERE token = $1 AND expires_at > NOW()",
      [token],
    );
    if (rows.length > 0) return next();
  } catch {}

  return res.status(401).json({ error: "unauthorized" });
}

/** POST /api/admin/login */
router.post("/admin/login", async (req, res) => {
  const { password } = req.body ?? {};
  if (typeof password !== "string" || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "invalid_password" });
  }
  try {
    await pool.query("DELETE FROM admin_sessions WHERE expires_at < NOW()");
    const token = crypto.randomBytes(32).toString("hex");
    await pool.query(
      "INSERT INTO admin_sessions (token, expires_at) VALUES ($1, NOW() + INTERVAL '24 hours')",
      [token],
    );
    req.log.info("Admin login");
    return res.json({ token });
  } catch (err) {
    req.log.error({ err }, "Admin login error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** DELETE /api/admin/logout */
router.delete("/admin/logout", requireAdmin, async (req, res) => {
  const token = req.headers.authorization!.slice(7);
  /* Only delete if it's an admin session token, not a user JWT */
  await pool.query("DELETE FROM admin_sessions WHERE token = $1", [token]).catch(() => {});
  return res.json({ ok: true });
});

/** GET /api/admin/stats */
router.get("/admin/stats", requireAdmin, async (req, res) => {
  try {
    const [
      totalViews, todayViews, uniqueSessions, deviceTypes,
      topPages, dailyViews, weeklyViews, monthlyViews,
      totalUsers, premiumUsers,
    ] = await Promise.all([
      pool.query("SELECT COUNT(*) AS count FROM analytics_events"),
      pool.query("SELECT COUNT(*) AS count FROM analytics_events WHERE created_at >= CURRENT_DATE"),
      pool.query("SELECT COUNT(DISTINCT session_id) AS count FROM analytics_events"),
      pool.query("SELECT device_type, COUNT(*) AS count FROM analytics_events GROUP BY device_type ORDER BY count DESC"),
      pool.query("SELECT page, COUNT(*) AS count FROM analytics_events GROUP BY page ORDER BY count DESC LIMIT 10"),
      pool.query(
        `SELECT TO_CHAR(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS date, COUNT(*) AS count
         FROM analytics_events WHERE created_at >= NOW() - INTERVAL '30 days'
         GROUP BY date ORDER BY date ASC`,
      ),
      pool.query("SELECT COUNT(*) AS count FROM analytics_events WHERE created_at >= NOW() - INTERVAL '7 days'"),
      pool.query("SELECT COUNT(*) AS count FROM analytics_events WHERE created_at >= NOW() - INTERVAL '30 days'"),
      pool.query("SELECT COUNT(*) AS count FROM users"),
      pool.query("SELECT COUNT(*) AS count FROM users WHERE premium_plan IS NOT NULL"),
    ]);

    return res.json({
      totalViews: Number(totalViews.rows[0].count),
      todayViews: Number(todayViews.rows[0].count),
      weeklyViews: Number(weeklyViews.rows[0].count),
      monthlyViews: Number(monthlyViews.rows[0].count),
      uniqueSessions: Number(uniqueSessions.rows[0].count),
      totalUsers: Number(totalUsers.rows[0].count),
      premiumUsers: Number(premiumUsers.rows[0].count),
      deviceTypes: deviceTypes.rows.map((r) => ({ type: r.device_type as string, count: Number(r.count) })),
      topPages: topPages.rows.map((r) => ({ page: r.page as string, count: Number(r.count) })),
      dailyViews: dailyViews.rows.map((r) => ({ date: r.date as string, count: Number(r.count) })),
    });
  } catch (err) {
    req.log.error({ err }, "Admin stats error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** GET /api/admin/users */
router.get("/admin/users", requireAdmin, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, name, email, role, premium_plan, premium_expires_at, xp, level, streak,
              created_at, last_login
       FROM users
       ORDER BY created_at DESC
       LIMIT 500`,
    );
    return res.json({ users: rows });
  } catch (err) {
    req.log.error({ err }, "Admin users error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** POST /api/admin/coupons/generate */
router.post("/admin/coupons/generate", requireAdmin, async (req, res) => {
  const { discount_percent } = req.body ?? {};
  const pct = Number(discount_percent);
  if (!isValidDiscountPercent(pct)) {
    return res.status(400).json({ error: "discount_percent must be 1-100" });
  }
  try {
    const suffix = crypto.randomBytes(3).toString("hex");
    const code = buildCouponCode(pct, suffix);
    await pool.query(
      "INSERT INTO discount_codes (code, discount_percent, plan) VALUES ($1, $2, 'monthly')",
      [code, pct],
    );
    return res.json({ code, discount_percent: pct, plan: "monthly" });
  } catch (err) {
    req.log.error({ err }, "Coupon generate error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** GET /api/admin/coupons */
router.get("/admin/coupons", requireAdmin, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT dc.id, dc.code, dc.discount_percent, dc.plan,
              u.email AS used_by_email, dc.used_at, dc.created_at
       FROM discount_codes dc
       LEFT JOIN users u ON u.id = dc.used_by
       ORDER BY dc.created_at DESC
       LIMIT 200`,
    );
    return res.json({ coupons: rows });
  } catch (err) {
    req.log.error({ err }, "Coupons list error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** POST /api/admin/users/:id/set-premium */
router.post("/admin/users/:id/set-premium", requireAdmin, async (req, res) => {
  const userId = Number(req.params.id);
  const { plan } = req.body ?? {};
  if (!["monthly", "yearly", "lifetime", "none"].includes(plan)) {
    return res.status(400).json({ error: "invalid plan" });
  }
  try {
    if (plan === "none") {
      await pool.query("UPDATE users SET premium_plan = NULL, premium_expires_at = NULL WHERE id = $1", [userId]);
    } else if (plan === "lifetime") {
      await pool.query("UPDATE users SET premium_plan = $1, premium_expires_at = NULL WHERE id = $2", [plan, userId]);
    } else {
      const expiresAt = computeExpiry(plan);
      await pool.query(
        "UPDATE users SET premium_plan = $1, premium_expires_at = $2 WHERE id = $3",
        [plan, expiresAt, userId],
      );
    }
    return res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Set premium error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
