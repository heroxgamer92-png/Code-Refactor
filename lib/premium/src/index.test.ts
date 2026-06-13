import { describe, it, expect } from "vitest";
import {
  PLANS,
  getPremiumStatus,
  isPremiumUser,
  computeExpiry,
  previewPrice,
  applyDiscount,
  buildCouponCode,
  normalizeCouponCode,
  isValidDiscountPercent,
  type PremiumUserRecord,
} from "./index";

/* ── getPremiumStatus ───────────────────────────────────────────────────── */

describe("getPremiumStatus", () => {
  const now = new Date("2026-06-13T00:00:00.000Z");
  const future = new Date("2026-07-13T00:00:00.000Z");
  const past = new Date("2026-05-13T00:00:00.000Z");

  it("returns 'none' for a null/undefined user", () => {
    for (const u of [null, undefined]) {
      const s = getPremiumStatus(u, now);
      expect(s).toEqual({
        isPremium: false,
        isLifetime: false,
        plan: null,
        expiresAt: null,
        isExpired: false,
        source: "none",
      });
    }
  });

  it("treats the owner role as lifetime premium regardless of plan/expiry", () => {
    const s = getPremiumStatus({ role: "owner", premium_plan: null, premium_expires_at: past }, now);
    expect(s).toMatchObject({
      isPremium: true,
      isLifetime: true,
      plan: "lifetime",
      expiresAt: null,
      isExpired: false,
      source: "owner",
    });
  });

  it("treats a lifetime grant as non-expiring premium", () => {
    const s = getPremiumStatus({ role: "user", premium_plan: "lifetime" }, now);
    expect(s).toMatchObject({
      isPremium: true,
      isLifetime: true,
      plan: "lifetime",
      expiresAt: null,
      source: "lifetime",
    });
  });

  it("returns 'none' when the user has no plan", () => {
    expect(getPremiumStatus({ role: "user", premium_plan: null }, now).source).toBe("none");
    expect(getPremiumStatus({ role: "user" }, now).isPremium).toBe(false);
  });

  it("marks an active monthly subscription as premium", () => {
    const s = getPremiumStatus({ premium_plan: "monthly", premium_expires_at: future }, now);
    expect(s).toMatchObject({
      isPremium: true,
      isLifetime: false,
      plan: "monthly",
      isExpired: false,
      source: "subscription",
    });
    expect(s.expiresAt).toBe(future.toISOString());
  });

  it("marks an expired monthly subscription as not premium", () => {
    const s = getPremiumStatus({ premium_plan: "monthly", premium_expires_at: past }, now);
    expect(s).toMatchObject({
      isPremium: false,
      isLifetime: false,
      plan: "monthly",
      isExpired: true,
      source: "subscription",
    });
  });

  it("handles yearly subscriptions (active and expired)", () => {
    expect(getPremiumStatus({ premium_plan: "yearly", premium_expires_at: future }, now).isPremium).toBe(true);
    expect(getPremiumStatus({ premium_plan: "yearly", premium_expires_at: past }, now).isExpired).toBe(true);
  });

  it("treats the exact expiry instant as expired (boundary)", () => {
    const s = getPremiumStatus({ premium_plan: "monthly", premium_expires_at: now }, now);
    expect(s.isPremium).toBe(false);
    expect(s.isExpired).toBe(true);
  });

  it("guards against a dated plan with no expiry recorded", () => {
    const s = getPremiumStatus({ premium_plan: "monthly", premium_expires_at: null }, now);
    expect(s.source).toBe("none");
    expect(s.isPremium).toBe(false);
  });

  it("guards against a dated plan with an unparseable expiry", () => {
    const s = getPremiumStatus({ premium_plan: "monthly", premium_expires_at: "not-a-date" }, now);
    expect(s.source).toBe("none");
    expect(s.isPremium).toBe(false);
  });

  it("accepts string expiry timestamps", () => {
    const s = getPremiumStatus({ premium_plan: "monthly", premium_expires_at: future.toISOString() }, now);
    expect(s.isPremium).toBe(true);
    expect(s.expiresAt).toBe(future.toISOString());
  });

  it("returns 'none' for an unknown plan value", () => {
    const s = getPremiumStatus({ premium_plan: "platinum" } as PremiumUserRecord, now);
    expect(s.source).toBe("none");
  });
});

describe("isPremiumUser", () => {
  const now = new Date("2026-06-13T00:00:00.000Z");
  it("mirrors getPremiumStatus().isPremium", () => {
    expect(isPremiumUser({ role: "owner" }, now)).toBe(true);
    expect(isPremiumUser({ premium_plan: "lifetime" }, now)).toBe(true);
    expect(isPremiumUser(null, now)).toBe(false);
    expect(isPremiumUser({ premium_plan: "monthly", premium_expires_at: new Date("2026-05-01") }, now)).toBe(false);
  });
});

/* ── computeExpiry ──────────────────────────────────────────────────────── */

describe("computeExpiry", () => {
  it("adds one month for the monthly plan", () => {
    const from = new Date("2026-01-15T00:00:00.000Z");
    expect(computeExpiry("monthly", from).toISOString()).toBe(new Date("2026-02-15T00:00:00.000Z").toISOString());
  });

  it("adds twelve months for the yearly plan", () => {
    const from = new Date("2026-01-15T00:00:00.000Z");
    expect(computeExpiry("yearly", from).toISOString()).toBe(new Date("2027-01-15T00:00:00.000Z").toISOString());
  });

  it("does not mutate the input date", () => {
    const from = new Date("2026-01-15T00:00:00.000Z");
    const snapshot = from.getTime();
    computeExpiry("monthly", from);
    expect(from.getTime()).toBe(snapshot);
  });
});

/* ── isValidDiscountPercent ─────────────────────────────────────────────── */

describe("isValidDiscountPercent", () => {
  it("accepts integers within [1, 100]", () => {
    expect(isValidDiscountPercent(1)).toBe(true);
    expect(isValidDiscountPercent(50)).toBe(true);
    expect(isValidDiscountPercent(100)).toBe(true);
  });

  it("rejects values outside the bounds", () => {
    expect(isValidDiscountPercent(0)).toBe(false);
    expect(isValidDiscountPercent(101)).toBe(false);
    expect(isValidDiscountPercent(-10)).toBe(false);
  });

  it("rejects non-finite and non-number values", () => {
    expect(isValidDiscountPercent(NaN)).toBe(false);
    expect(isValidDiscountPercent(Infinity)).toBe(false);
    expect(isValidDiscountPercent("50")).toBe(false);
    expect(isValidDiscountPercent(null)).toBe(false);
    expect(isValidDiscountPercent(undefined)).toBe(false);
  });
});

/* ── applyDiscount ──────────────────────────────────────────────────────── */

describe("applyDiscount", () => {
  it("applies a percentage and rounds to cents", () => {
    expect(applyDiscount(3, 50)).toBe(1.5);
    expect(applyDiscount(30, 10)).toBe(27);
    expect(applyDiscount(3, 33)).toBe(2.01); // 3 * 0.67 = 2.01
  });

  it("rounds half-cent results to the nearest cent", () => {
    // 9.99 * (1 - 0.15) = 8.4915 -> 8.49
    expect(applyDiscount(9.99, 15)).toBe(8.49);
  });

  it("returns the original price for an invalid percent", () => {
    expect(applyDiscount(3, 0)).toBe(3);
    expect(applyDiscount(3, 101)).toBe(3);
    expect(applyDiscount(3, NaN)).toBe(3);
  });

  it("returns zero for a 100% discount", () => {
    expect(applyDiscount(30, 100)).toBe(0);
  });
});

/* ── coupon code helpers ────────────────────────────────────────────────── */

describe("buildCouponCode", () => {
  it("builds EASYA{percent}{UPPER-HEX}", () => {
    expect(buildCouponCode(50, "a1b2c3")).toBe("EASYA50A1B2C3");
    expect(buildCouponCode(10, "ABC123")).toBe("EASYA10ABC123");
  });
});

describe("normalizeCouponCode", () => {
  it("trims surrounding whitespace and uppercases", () => {
    expect(normalizeCouponCode("  easya50a1b2c3 ")).toBe("EASYA50A1B2C3");
    expect(normalizeCouponCode("EasyA10")).toBe("EASYA10");
  });
});

/* ── previewPrice ───────────────────────────────────────────────────────── */

describe("previewPrice", () => {
  it("returns the base price for monthly with no coupon", () => {
    const p = previewPrice("monthly");
    expect(p).toMatchObject({
      plan: "monthly",
      basePrice: PLANS.monthly.price,
      originalPrice: PLANS.monthly.originalPrice,
      discountPercent: 0,
      finalPrice: PLANS.monthly.price,
      couponApplied: false,
    });
    expect(p.couponError).toBeUndefined();
  });

  it("applies a valid coupon to the monthly (coupon-eligible) plan", () => {
    const p = previewPrice("monthly", 50);
    expect(p).toMatchObject({
      discountPercent: 50,
      finalPrice: 1.5,
      couponApplied: true,
    });
    expect(p.couponError).toBeUndefined();
  });

  it("rejects coupons on the yearly (non-eligible) plan", () => {
    const p = previewPrice("yearly", 50);
    expect(p).toMatchObject({
      plan: "yearly",
      finalPrice: PLANS.yearly.price,
      couponApplied: false,
      couponError: "not_eligible",
    });
  });

  it("ignores an invalid discount percent and returns the base price", () => {
    expect(previewPrice("monthly", 0).couponApplied).toBe(false);
    expect(previewPrice("monthly", 101).finalPrice).toBe(PLANS.monthly.price);
    expect(previewPrice("monthly", null).couponApplied).toBe(false);
  });
});
