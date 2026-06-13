import type { PaymentProvider, CheckoutRequest, CheckoutResult } from "./types";

/**
 * Stripe provider. Wired behind the common interface but intentionally not
 * live — it reports "coming soon" until `STRIPE_SECRET_KEY` is configured, at
 * which point a real Checkout Session would be created here.
 */
export class StripeProvider implements PaymentProvider {
  readonly id = "stripe" as const;
  readonly name = "Stripe";
  readonly description = "Global cards, Apple Pay & Google Pay.";
  readonly currencies = ["USD", "EUR", "GBP"];

  isConfigured(): boolean {
    return Boolean(process.env.STRIPE_SECRET_KEY);
  }

  async createCheckout(req: CheckoutRequest): Promise<CheckoutResult> {
    if (!this.isConfigured()) {
      return {
        status: "not_configured",
        provider: this.id,
        message: "Stripe is not configured yet — global card payments are coming soon.",
      };
    }
    // Future: create a Stripe Checkout Session for req.plan / req.amount and
    // return { status: "redirect", provider: this.id, url: session.url }.
    return {
      status: "coming_soon",
      provider: this.id,
      message: "Stripe checkout is coming soon.",
    };
  }
}
