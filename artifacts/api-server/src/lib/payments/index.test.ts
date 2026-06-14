import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { getProvider, listProviders } from "./index";

/**
 * Provider abstraction tests. With no API keys configured, every provider must
 * report itself as not-configured / coming-soon and must never throw — checkout
 * has to degrade gracefully until real keys are wired in.
 */
describe("payment provider abstraction", () => {
  beforeEach(() => {
    // Ensure no provider looks configured regardless of the host environment.
    vi.stubEnv("STRIPE_SECRET_KEY", "");
    vi.stubEnv("PAYMOB_API_KEY", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("lists every provider as coming_soon when no keys are set", () => {
    const providers = listProviders();
    expect(providers.map((p) => p.id).sort()).toEqual(["paymob", "stripe"]);
    for (const p of providers) {
      expect(p.configured).toBe(false);
      expect(p.availability).toBe("coming_soon");
      expect(p.name).toBeTruthy();
      expect(Array.isArray(p.currencies)).toBe(true);
    }
  });

  it("returns the matching provider instance from getProvider", () => {
    expect(getProvider("stripe").id).toBe("stripe");
    expect(getProvider("paymob").id).toBe("paymob");
  });

  it("createCheckout returns not_configured without throwing when keys are missing", async () => {
    for (const id of ["stripe", "paymob"] as const) {
      const result = await getProvider(id).createCheckout({
        plan: "monthly",
        userId: 1,
        email: "u@example.com",
        amount: 3,
        currency: "USD",
        couponCode: null,
        discountPercent: 0,
      });
      expect(result).toMatchObject({ status: "not_configured", provider: id });
      expect("message" in result && result.message).toBeTruthy();
    }
  });

  it("reports a provider as available once its key is configured", () => {
    vi.stubEnv("STRIPE_SECRET_KEY", "sk_test_123");
    const stripe = listProviders().find((p) => p.id === "stripe")!;
    expect(stripe.configured).toBe(true);
    expect(stripe.availability).toBe("available");
  });

  it("createCheckout returns coming_soon (not redirect) once configured but not live", async () => {
    vi.stubEnv("STRIPE_SECRET_KEY", "sk_test_123");
    const result = await getProvider("stripe").createCheckout({
      plan: "monthly",
      userId: 1,
      email: "u@example.com",
      amount: 3,
      currency: "USD",
      couponCode: null,
      discountPercent: 0,
    });
    expect(result).toMatchObject({ status: "coming_soon", provider: "stripe" });
  });
});
