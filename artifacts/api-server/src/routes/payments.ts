import { Router } from "express";
import { pool } from "@workspace/db";
import {
  PLANS,
  isPurchasablePlan,
  isPaymentProviderId,
  previewPrice,
  normalizeCouponCode,
  type PurchasablePlanId,
} from "@workspace/premium";
import { requireAuth } from "../middlewares/auth";
import { getProvider, listProviders } from "../lib/payments";
import { getUserPremiumStatus } from "../lib/premium";

const router = Router();

/** Look up a coupon and return its discount, or an error reason. Non-consuming. */
async function lookupCoupon(code: string): Promise<
  | { ok: true; id: number; discountPercent: number }
  | { ok: false; error: "invalid_code" | "code_already_used" }
> {
  const { rows } = await pool.query(
    "SELECT id, discount_percent, used_by FROM discount_codes WHERE code = $1",
    [code],
  );
  if (rows.length === 0) return { ok: false, error: "invalid_code" };
  const c = rows[0] as { id: number; discount_percent: number; used_by: number | null };
  if (c.used_by !== null) return { ok: false, error: "code_already_used" };
  return { ok: true, id: c.id, discountPercent: c.discount_percent };
}

/** GET /api/payments/plans — purchasable plans with original-vs-current pricing. */
router.get("/payments/plans", (_req, res) => {
  return res.json({ plans: Object.values(PLANS) });
});

/** GET /api/payments/providers — available payment providers + configured state. */
router.get("/payments/providers", (_req, res) => {
  return res.json({ providers: listProviders() });
});

/** GET /api/payments/status — current user's premium status (single source of truth). */
router.get("/payments/status", requireAuth, async (req, res) => {
  try {
    const status = await getUserPremiumStatus(req.user!.userId);
    return res.json(status);
  } catch (err) {
    req.log.error({ err }, "Premium status error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** POST /api/payments/validate-coupon — validate a code WITHOUT consuming it. */
router.post("/payments/validate-coupon", requireAuth, async (req, res) => {
  const { code, plan } = req.body ?? {};
  if (!code || typeof code !== "string") return res.status(400).json({ error: "code_required" });
  const targetPlan: PurchasablePlanId = isPurchasablePlan(plan) ? plan : "monthly";
  try {
    const result = await lookupCoupon(normalizeCouponCode(code));
    if (!result.ok) return res.status(result.error === "invalid_code" ? 404 : 409).json({ error: result.error });

    const preview = previewPrice(targetPlan, result.discountPercent);
    if (preview.couponError === "not_eligible") {
      return res.status(409).json({ error: "not_eligible_for_plan", discount_percent: result.discountPercent });
    }
    return res.json({
      ok: true,
      code: normalizeCouponCode(code),
      discount_percent: result.discountPercent,
      plan: targetPlan,
      preview,
    });
  } catch (err) {
    req.log.error({ err }, "Validate coupon error");
    return res.status(500).json({ error: "server_error" });
  }
});

/**
 * POST /api/payments/checkout — route a plan purchase through a provider.
 * Validates the (optional) coupon non-consumingly, computes the final price,
 * and asks the chosen provider to begin checkout. Until a provider is
 * configured this gracefully returns a "coming soon" / "not configured" status.
 * The coupon is NOT consumed here — it is redeemed only on a completed payment.
 */
router.post("/payments/checkout", requireAuth, async (req, res) => {
  const { plan, provider, couponCode } = req.body ?? {};
  if (!isPurchasablePlan(plan)) return res.status(400).json({ error: "invalid_plan" });
  if (!isPaymentProviderId(provider)) return res.status(400).json({ error: "invalid_provider" });

  try {
    // Block redundant purchases by already-premium users.
    const status = await getUserPremiumStatus(req.user!.userId);
    if (status.isPremium) return res.status(409).json({ error: "already_premium", status });

    let discountPercent = 0;
    let normalizedCoupon: string | null = null;
    if (couponCode && typeof couponCode === "string") {
      const result = await lookupCoupon(normalizeCouponCode(couponCode));
      if (!result.ok) return res.status(result.error === "invalid_code" ? 404 : 409).json({ error: result.error });
      const preview = previewPrice(plan, result.discountPercent);
      if (preview.couponError === "not_eligible") return res.status(409).json({ error: "not_eligible_for_plan" });
      discountPercent = result.discountPercent;
      normalizedCoupon = normalizeCouponCode(couponCode);
    }

    const preview = previewPrice(plan, discountPercent || null);
    const chosen = getProvider(provider);
    const result = await chosen.createCheckout({
      plan,
      userId: req.user!.userId,
      email: req.user!.email,
      amount: preview.finalPrice,
      currency: "USD",
      couponCode: normalizedCoupon,
      discountPercent,
    });

    return res.json({ checkout: result, preview });
  } catch (err) {
    req.log.error({ err }, "Checkout error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
