import type { PaymentProviderId, ProviderInfo } from "@workspace/premium";
import { PROVIDER_IDS } from "@workspace/premium";
import type { PaymentProvider } from "./types";
import { StripeProvider } from "./stripe";
import { PaymobProvider } from "./paymob";

export type { PaymentProvider, CheckoutRequest, CheckoutResult } from "./types";

const REGISTRY: Record<PaymentProviderId, PaymentProvider> = {
  stripe: new StripeProvider(),
  paymob: new PaymobProvider(),
};

export function getProvider(id: PaymentProviderId): PaymentProvider {
  return REGISTRY[id];
}

/** Public-facing metadata for every registered provider. */
export function listProviders(): ProviderInfo[] {
  return PROVIDER_IDS.map((id) => {
    const p = REGISTRY[id];
    const configured = p.isConfigured();
    return {
      id: p.id,
      name: p.name,
      description: p.description,
      currencies: p.currencies,
      configured,
      availability: configured ? "available" : "coming_soon",
    };
  });
}
