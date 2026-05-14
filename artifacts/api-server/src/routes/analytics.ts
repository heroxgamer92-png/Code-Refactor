import { Router } from "express";
import { pool } from "@workspace/db";

const router = Router();

function detectDevice(ua: string): "mobile" | "tablet" | "desktop" {
  if (/tablet|ipad|playbook|silk/i.test(ua)) return "tablet";
  if (/mobile|android|iphone|ipod|blackberry|opera mini|iemobile/i.test(ua)) return "mobile";
  return "desktop";
}

router.post("/analytics/track", async (req, res) => {
  try {
    const { sessionId, page, referrer } = req.body ?? {};
    const ua = req.headers["user-agent"] ?? "";
    const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim()
      ?? req.socket.remoteAddress
      ?? null;
    const device = detectDevice(ua);

    await pool.query(
      `INSERT INTO analytics_events (session_id, page, referrer, user_agent, ip, device_type)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        typeof sessionId === "string" ? sessionId.slice(0, 64) : "unknown",
        typeof page === "string" ? page.slice(0, 500) : "/",
        typeof referrer === "string" ? referrer.slice(0, 500) : null,
        typeof ua === "string" ? ua.slice(0, 500) : null,
        ip,
        device,
      ],
    );

    return res.status(201).json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Analytics track error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
