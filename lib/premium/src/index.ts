/**
 * @workspace/premium — single source of truth for premium plans, premium-status
 * resolution, coupon math, and payment-provider metadata.
 *
 * This package is intentionally free of any runtime/DB/HTTP dependencies so it
 * can be shared by both the API server and the web frontend.
 */

/* ── Plans ─────────────────────────────────────────────────────────────── */

/** Plans a user can hold. `lifetime` is granted (owner/admin), not purchasable. */
export type PlanId = "monthly" | "yearly" | "lifetime";

/** Plans a user can purchase via checkout. */
export type PurchasablePlanId = "monthly" | "yearly";

export interface PlanConfig {
  id: PurchasablePlanId;
  /** Current price in USD. */
  price: number;
  /** Original (pre-launch-discount) price in USD, for strike-through display. */
  originalPrice: number;
  /** Billing interval length in months. */
  intervalMonths: number;
  /** Whether discount coupons may be applied to this plan. */
  couponEligible: boolean;
}

export const PLANS = {
  monthly: {
    id: "monthly",
    price: 3,
    originalPrice: 6,
    intervalMonths: 1,
    couponEligible: true,
  },
  yearly: {
    id: "yearly",
    price: 30,
    originalPrice: 50,
    intervalMonths: 12,
    couponEligible: false,
  },
} as const satisfies Record<PurchasablePlanId, PlanConfig>;

export function isPurchasablePlan(plan: unknown): plan is PurchasablePlanId {
  return plan === "monthly" || plan === "yearly";
}

export function getPlan(plan: PurchasablePlanId): PlanConfig {
  return PLANS[plan];
}

/** Format a USD amount for display (no trailing `.00`). */
export function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

/* ── Premium status ────────────────────────────────────────────────────── */

/** Minimal shape needed to resolve premium status (matches the `users` row). */
export interface PremiumUserRecord {
  role?: string | null;
  premium_plan?: string | null;
  premium_expires_at?: string | Date | null;
}

export type PremiumSource = "owner" | "lifetime" | "subscription" | "none";

export interface PremiumStatus {
  /** True if the user currently has active premium access. */
  isPremium: boolean;
  /** True for non-expiring access (owner or lifetime grant). */
  isLifetime: boolean;
  /** The active plan, or null when not premium. */
  plan: PlanId | null;
  /** ISO expiry timestamp, or null for lifetime/none. */
  expiresAt: string | null;
  /** True when a subscription plan exists but has lapsed. */
  isExpired: boolean;
  /** Where the premium status comes from. */
  source: PremiumSource;
}

function toIso(value: string | Date | null | undefined): string | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/**
 * Resolve a user's premium status. This is THE single source of truth — the
 * backend and frontend must both gate premium features through this helper.
 *
 * Rules:
 *  - Owner role → always lifetime premium (free, never expires).
 *  - `premium_plan === 'lifetime'` → lifetime premium.
 *  - monthly/yearly → active only while `premium_expires_at` is in the future.
 */
export function getPremiumStatus(
  user: PremiumUserRecord | null | undefined,
  now: Date = new Date(),
): PremiumStatus {
  const none: PremiumStatus = {
    isPremium: false,
    isLifetime: false,
    plan: null,
    expiresAt: null,
    isExpired: false,
    source: "none",
  };
  if (!user) return none;

  if (user.role === "owner") {
    return { isPremium: true, isLifetime: true, plan: "lifetime", expiresAt: null, isExpired: false, source: "owner" };
  }

  const plan = user.premium_plan;
  if (!plan) return none;

  if (plan === "lifetime") {
    return { isPremium: true, isLifetime: true, plan: "lifetime", expiresAt: null, isExpired: false, source: "lifetime" };
  }

  if (plan === "monthly" || plan === "yearly") {
    const expiresAt = toIso(user.premium_expires_at);
    // No expiry recorded for a dated plan → treat as inactive (data integrity guard).
    if (!expiresAt) return none;
    const expired = new Date(expiresAt).getTime() <= now.getTime();
    return {
      isPremium: !expired,
      isLifetime: false,
      plan,
      expiresAt,
      isExpired: expired,
      source: "subscription",
    };
  }

  return none;
}

export function isPremiumUser(user: PremiumUserRecord | null | undefined, now?: Date): boolean {
  return getPremiumStatus(user, now).isPremium;
}

/** Compute the expiry timestamp for a freshly purchased/granted plan. */
export function computeExpiry(plan: PurchasablePlanId, from: Date = new Date()): Date {
  const d = new Date(from);
  d.setMonth(d.getMonth() + PLANS[plan].intervalMonths);
  return d;
}

/* ── Coupons & discounts ───────────────────────────────────────────────── */

export const COUPON_PREFIX = "EASYA";

export function isValidDiscountPercent(pct: unknown): pct is number {
  return typeof pct === "number" && Number.isFinite(pct) && pct >= 1 && pct <= 100;
}

/** Build a coupon code: `EASYA{percent}{UPPER-HEX}` e.g. `EASYA50A1B2C3`. */
export function buildCouponCode(percent: number, randomHex: string): string {
  return `${COUPON_PREFIX}${percent}${randomHex.toUpperCase()}`;
}

/** Normalize user-entered coupon input for lookup. */
export function normalizeCouponCode(code: string): string {
  return code.trim().toUpperCase();
}

/** Apply a percentage discount to a price, rounded to cents. */
export function applyDiscount(price: number, percent: number): number {
  if (!isValidDiscountPercent(percent)) return price;
  return Math.round(price * (1 - percent / 100) * 100) / 100;
}

export interface PricePreview {
  plan: PurchasablePlanId;
  basePrice: number;
  originalPrice: number;
  discountPercent: number;
  finalPrice: number;
  couponApplied: boolean;
  /** Reason a coupon was rejected for this plan, if any. */
  couponError?: "not_eligible";
}

/**
 * Compute the price the user will pay for a plan, optionally with a coupon.
 * Coupons only apply to coupon-eligible plans (monthly).
 */
export function previewPrice(plan: PurchasablePlanId, discountPercent?: number | null): PricePreview {
  const cfg = PLANS[plan];
  const base: PricePreview = {
    plan,
    basePrice: cfg.price,
    originalPrice: cfg.originalPrice,
    discountPercent: 0,
    finalPrice: cfg.price,
    couponApplied: false,
  };
  if (!discountPercent || !isValidDiscountPercent(discountPercent)) return base;
  if (!cfg.couponEligible) return { ...base, couponError: "not_eligible" };
  return {
    ...base,
    discountPercent,
    finalPrice: applyDiscount(cfg.price, discountPercent),
    couponApplied: true,
  };
}

/* ── Payment providers (metadata shared with the frontend) ─────────────── */

export type PaymentProviderId = "stripe" | "paymob";

export type ProviderAvailability = "available" | "coming_soon";

export interface ProviderInfo {
  id: PaymentProviderId;
  name: string;
  description: string;
  /** Currencies the provider would charge in. */
  currencies: string[];
  /** True once required API keys/config are present. */
  configured: boolean;
  availability: ProviderAvailability;
}

export const PROVIDER_IDS: readonly PaymentProviderId[] = ["stripe", "paymob"] as const;

export function isPaymentProviderId(id: unknown): id is PaymentProviderId {
  return id === "stripe" || id === "paymob";
}
