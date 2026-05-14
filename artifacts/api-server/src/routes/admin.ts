import { Router } from "express";
import { pool } from "@workspace/db";
import crypto from "crypto";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "zm_admin_2026";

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
  try {
    const { rows } = await pool.query(
      "SELECT id FROM admin_sessions WHERE token = $1 AND expires_at > NOW()",
      [token],
    );
    if (rows.length === 0) return res.status(401).json({ error: "unauthorized" });
    return next();
  } catch {
    return res.status(500).json({ error: "server_error" });
  }
}

/** POST /api/admin/login */
router.post("/admin/login", async (req, res) => {
  const { password } = req.body ?? {};
  if (typeof password !== "string" || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "invalid_password" });
  }
  try {
    // Cleanup expired sessions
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
  await pool.query("DELETE FROM admin_sessions WHERE token = $1", [token]);
  return res.json({ ok: true });
});

/** GET /api/admin/stats */
router.get("/admin/stats", requireAdmin, async (req, res) => {
  try {
    const [
      totalViews,
      todayViews,
      uniqueSessions,
      deviceTypes,
      topPages,
      dailyViews,
      recentContacts,
      weeklyViews,
      monthlyViews,
    ] = await Promise.all([
      // Total views
      pool.query("SELECT COUNT(*) AS count FROM analytics_events"),
      // Today
      pool.query(
        "SELECT COUNT(*) AS count FROM analytics_events WHERE created_at >= CURRENT_DATE",
      ),
      // Unique sessions (all time)
      pool.query(
        "SELECT COUNT(DISTINCT session_id) AS count FROM analytics_events",
      ),
      // Device breakdown
      pool.query(
        `SELECT device_type, COUNT(*) AS count
         FROM analytics_events
         GROUP BY device_type
         ORDER BY count DESC`,
      ),
      // Top pages
      pool.query(
        `SELECT page, COUNT(*) AS count
         FROM analytics_events
         GROUP BY page
         ORDER BY count DESC
         LIMIT 10`,
      ),
      // Daily views — last 30 days
      pool.query(
        `SELECT TO_CHAR(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS date, COUNT(*) AS count
         FROM analytics_events
         WHERE created_at >= NOW() - INTERVAL '30 days'
         GROUP BY date
         ORDER BY date ASC`,
      ),
      // Recent contact submissions
      pool.query(
        `SELECT name, email, subject, created_at
         FROM contact_submissions
         ORDER BY created_at DESC
         LIMIT 10`,
      ),
      // Weekly views (last 7 days)
      pool.query(
        "SELECT COUNT(*) AS count FROM analytics_events WHERE created_at >= NOW() - INTERVAL '7 days'",
      ),
      // Monthly views (last 30 days)
      pool.query(
        "SELECT COUNT(*) AS count FROM analytics_events WHERE created_at >= NOW() - INTERVAL '30 days'",
      ),
    ]);

    return res.json({
      totalViews: Number(totalViews.rows[0].count),
      todayViews: Number(todayViews.rows[0].count),
      weeklyViews: Number(weeklyViews.rows[0].count),
      monthlyViews: Number(monthlyViews.rows[0].count),
      uniqueSessions: Number(uniqueSessions.rows[0].count),
      deviceTypes: deviceTypes.rows.map((r) => ({
        type: r.device_type as string,
        count: Number(r.count),
      })),
      topPages: topPages.rows.map((r) => ({
        page: r.page as string,
        count: Number(r.count),
      })),
      dailyViews: dailyViews.rows.map((r) => ({
        date: r.date as string,
        count: Number(r.count),
      })),
      recentContacts: recentContacts.rows,
    });
  } catch (err) {
    req.log.error({ err }, "Admin stats error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
