import type { PaymentProvider, CheckoutRequest, CheckoutResult } from "./types";

/**
 * Paymob provider (popular across Egypt / MENA). Wired behind the common
 * interface but intentionally not live — it reports "coming soon" until
 * `PAYMOB_API_KEY` is configured, at which point a real payment intention /
 * iframe URL would be created here.
 */
export class PaymobProvider implements PaymentProvider {
  readonly id = "paymob" as const;
  readonly name = "Paymob";
  readonly description = "Local cards & wallets across Egypt and MENA.";
  readonly currencies = ["EGP", "USD"];

  isConfigured(): boolean {
    return Boolean(process.env.PAYMOB_API_KEY);
  }

  async createCheckout(req: CheckoutRequest): Promise<CheckoutResult> {
    if (!this.isConfigured()) {
      return {
        status: "not_configured",
        provider: this.id,
        message: "Paymob is not configured yet — local card & wallet payments are coming soon.",
      };
    }
    // Future: authenticate, register an order, create a payment key, and return
    // { status: "redirect", provider: this.id, url: iframeUrl }.
    return {
      status: "coming_soon",
      provider: this.id,
      message: "Paymob checkout is coming soon.",
    };
  }
}
