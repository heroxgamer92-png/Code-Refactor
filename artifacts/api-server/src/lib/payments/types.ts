import type { PaymentProviderId, PurchasablePlanId } from "@workspace/premium";

export interface CheckoutRequest {
  plan: PurchasablePlanId;
  userId: number;
  email: string;
  /** Final amount to charge after any discount, in `currency` units. */
  amount: number;
  currency: string;
  couponCode?: string | null;
  discountPercent?: number;
}

export type CheckoutResult =
  /** Provider produced a hosted checkout/redirect URL. */
  | { status: "redirect"; provider: PaymentProviderId; url: string }
  /** Provider is wired but intentionally not live yet. */
  | { status: "coming_soon"; provider: PaymentProviderId; message: string }
  /** Provider is missing required API keys/config. */
  | { status: "not_configured"; provider: PaymentProviderId; message: string };

/**
 * Common interface every payment provider implements. New providers (PayPal,
 * Fawry, etc.) only need to implement this contract and register themselves.
 */
export interface PaymentProvider {
  readonly id: PaymentProviderId;
  readonly name: string;
  readonly description: string;
  readonly currencies: string[];
  /** True once the provider's required secrets/config are present. */
  isConfigured(): boolean;
  /** Begin a checkout. Implementations must never throw for missing config. */
  createCheckout(req: CheckoutRequest): Promise<CheckoutResult>;
}
