import type { Request, Response, NextFunction } from "express";
import { pool } from "@workspace/db";
import { getPremiumStatus, type PremiumStatus, type PremiumUserRecord } from "@workspace/premium";

export { getPremiumStatus } from "@workspace/premium";
export type { PremiumStatus } from "@workspace/premium";

/**
 * Backend single source of truth: fetch a user's premium-relevant columns and
 * resolve their current premium status via the shared helper. Owner role is
 * resolved as lifetime premium inside `getPremiumStatus`.
 */
export async function getUserPremiumStatus(userId: number): Promise<PremiumStatus> {
  const { rows } = await pool.query(
    "SELECT role, premium_plan, premium_expires_at FROM users WHERE id = $1",
    [userId],
  );
  const user = rows[0] as PremiumUserRecord | undefined;
  return getPremiumStatus(user ?? null);
}

/** Express middleware that gates a route to active-premium users only. */
export async function requirePremium(req: Request, res: Response, next: NextFunction) {
  if (!req.user) return res.status(401).json({ error: "unauthorized" });
  try {
    const status = await getUserPremiumStatus(req.user.userId);
    if (!status.isPremium) {
      return res.status(403).json({ error: "premium_required", status });
    }
    return next();
  } catch (err) {
    req.log.error({ err }, "requirePremium check failed");
    return res.status(500).json({ error: "server_error" });
  }
}
