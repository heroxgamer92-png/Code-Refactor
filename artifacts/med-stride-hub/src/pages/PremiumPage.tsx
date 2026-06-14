import { useState, useEffect } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { useAuth, getToken } from "@/lib/auth/AuthContext";
import { PLANS, formatUsd, previewPrice, type ProviderInfo, type PaymentProviderId, type PurchasablePlanId } from "@workspace/premium";

interface AppliedCoupon { code: string; discount_percent: number }

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

/* ── Checkout modal wired to the payment-provider abstraction ──────────── */
function CheckoutModal({ plan, coupon, onClose }: { plan: PurchasablePlanId; coupon: AppliedCoupon | null; onClose: () => void }) {
  const { t } = useI18n();
  const { isPremium } = useAuth();
  const features = plan === "monthly" ? t.premium.monthlyFeatures : t.premium.yearlyFeatures;

  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [selected, setSelected] = useState<PaymentProviderId | null>(null);
  const [processing, setProcessing] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);

  /* Coupon only applies to coupon-eligible plans (monthly). */
  const preview = previewPrice(plan, coupon && PLANS[plan].couponEligible ? coupon.discount_percent : null);

  useEffect(() => {
    let alive = true;
    fetch("/api/payments/providers")
      .then((r) => r.json())
      .then((d: { providers?: ProviderInfo[] }) => {
        if (!alive) return;
        const list = d.providers ?? [];
        setProviders(list);
        setSelected(list[0]?.id ?? null);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const token = getToken();

  async function startCheckout() {
    if (!selected) return;
    setProcessing(true);
    setResultMsg(null);
    try {
      const r = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token ?? ""}` },
        body: JSON.stringify({ plan, provider: selected, couponCode: preview.couponApplied ? coupon?.code : undefined }),
      });
      const data = await r.json() as { checkout?: { status: string; url?: string } };
      if (r.ok && data.checkout?.status === "redirect" && data.checkout.url) {
        window.location.href = data.checkout.url;
        return;
      }
      /* Any non-redirect outcome (coming_soon / not_configured) → friendly note. */
      setResultMsg(t.premium.checkoutComingSoonMsg);
    } catch {
      setResultMsg(t.premium.couponConnError);
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl border border-[var(--gold-soft)]/60 bg-card shadow-2xl overflow-hidden z-10">
        <div className="h-1.5" style={{ background: "var(--gradient-gold)" }} />
        <div className="p-8 text-center">
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
            style={{ background: "color-mix(in oklab, var(--gold) 12%, var(--beige))" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-[var(--gold-deep)]">
              <rect x="1" y="4" width="22" height="16" rx="2" />
              <path d="M1 10h22" />
            </svg>
          </div>

          <h2 className="text-xl font-bold text-ink mb-2">
            {plan === "monthly" ? t.premium.checkoutMonthlyTitle : t.premium.checkoutYearlyTitle}
          </h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            {t.premium.checkoutDesc}
          </p>

          {/* Price summary */}
          <div className="rounded-2xl border border-border/50 bg-muted/30 p-4 mb-6 text-start space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground/75">{plan === "monthly" ? t.premium.planMonthlyTitle : t.premium.planYearlyTitle}</span>
              <span className="text-foreground/75">{formatUsd(preview.basePrice)}</span>
            </div>
            {preview.couponApplied && (
              <div className="flex items-center justify-between text-sm text-green-600 dark:text-green-400">
                <span>{t.premium.couponDiscountLabel(preview.discountPercent)}</span>
                <span>−{formatUsd(Math.round((preview.basePrice - preview.finalPrice) * 100) / 100)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-base font-bold text-ink pt-1.5 border-t border-border/50">
              <span>{t.premium.totalLabel}</span>
              <span>{formatUsd(preview.finalPrice)}</span>
            </div>
          </div>

          {token && !isPremium ? (
            <>
              {/* Provider selection */}
              <p className="text-xs font-semibold text-ink mb-2 uppercase tracking-wider text-start">{t.premium.choosePaymentMethod}</p>
              <div className="space-y-2 mb-6">
                {providers.map((p) => (
                  <button key={p.id} onClick={() => setSelected(p.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition-all ${
                      selected === p.id ? "border-[var(--gold-soft)] bg-[color-mix(in_oklab,var(--gold)_8%,transparent)]" : "border-border/60 hover:bg-accent"
                    }`}>
                    <span>
                      <span className="block text-sm font-semibold text-ink">{p.name}</span>
                      <span className="block text-xs text-muted-foreground">{p.description}</span>
                    </span>
                    {p.availability === "coming_soon" && (
                      <span className="text-[0.6rem] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 whitespace-nowrap">
                        {t.premium.comingSoonStatus}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {resultMsg && (
                <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 p-3.5 mb-6">
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">{resultMsg}</p>
                </div>
              )}

              <div className="space-y-3">
                <button onClick={startCheckout} disabled={!selected || processing}
                  className="block w-full py-3 rounded-2xl text-white text-sm font-semibold text-center transition-all hover:scale-[1.02] disabled:opacity-50"
                  style={{ background: "var(--gradient-gold)" }}>
                  {processing ? t.premium.processingLabel : t.premium.continueLabel}
                </button>
                <button onClick={onClose}
                  className="block w-full py-3 rounded-2xl border border-border/60 text-sm font-medium text-foreground/80 hover:bg-accent transition-colors">
                  {t.premium.maybeLater}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-2xl border border-border/50 bg-muted/30 p-4 mb-6 text-start">
                <p className="text-xs font-semibold text-ink mb-2 uppercase tracking-wider">{t.premium.whatsIncluded}</p>
                <ul className="space-y-1.5">
                  {features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-foreground/75">
                      <span className="text-[var(--gold-deep)]"><CheckIcon /></span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 p-3.5 mb-6">
                <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">{t.premium.waitlistNote}</p>
              </div>

              <div className="space-y-3">
                <Link href="/signup"
                  className="block w-full py-3 rounded-2xl text-white text-sm font-semibold text-center transition-all hover:scale-[1.02]"
                  style={{ background: "var(--gradient-gold)" }}>
                  {t.premium.createAccountNow}
                </Link>
                <button onClick={onClose}
                  className="block w-full py-3 rounded-2xl border border-border/60 text-sm font-medium text-foreground/80 hover:bg-accent transition-colors">
                  {t.premium.maybeLater}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PriceCard({
  title, price, originalPrice, period, desc, features, cta, ctaHref, onSubscribe, highlight, badge,
}: {
  title: string; price: string; originalPrice?: string; period: string; desc: string;
  features: readonly string[]; cta: string; ctaHref?: string; onSubscribe?: () => void; highlight?: boolean; badge?: string;
}) {
  return (
    <div className={`relative rounded-3xl flex flex-col h-full transition-all duration-300 ${
      highlight
        ? "border-2 border-[var(--gold-soft)] premium-shadow scale-[1.02] md:scale-[1.04]"
        : "border border-border/60 card-shadow hover:premium-shadow hover:-translate-y-1"
    }`}
      style={highlight
        ? { background: "linear-gradient(145deg, var(--beige), color-mix(in oklab, var(--gold) 7%, var(--card)))" }
        : { background: "var(--card)" }}>

      {highlight && <div className="absolute top-0 start-0 end-0 h-1.5 rounded-t-3xl" style={{ background: "var(--gradient-gold)" }} />}

      {badge && (
        <span className="absolute -top-3.5 start-1/2 -translate-x-1/2 text-[0.65rem] font-bold uppercase tracking-wider px-4 py-1 rounded-full text-white shadow-md whitespace-nowrap"
          style={{ background: "var(--gradient-gold)" }}>
          {badge}
        </span>
      )}

      <div className="p-8 flex flex-col flex-1">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-ink mb-1">{title}</h3>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>

        <div className="mb-6">
          {originalPrice && (
            <p className="text-sm text-muted-foreground line-through mb-0.5">{originalPrice}</p>
          )}
          <div className="flex items-end gap-1.5">
            <span className="text-4xl font-bold text-ink">{price}</span>
            <span className="text-sm text-muted-foreground mb-1">/{period}</span>
          </div>
        </div>

        <ul className="space-y-3 mb-8 flex-1">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm">
              <span className="text-[var(--gold-deep)] mt-0.5"><CheckIcon /></span>
              <span className="text-foreground/80">{f}</span>
            </li>
          ))}
        </ul>

        {onSubscribe ? (
          <button onClick={onSubscribe}
            className={`w-full py-3.5 rounded-2xl text-sm font-semibold text-center transition-all hover:scale-[1.02] ${
              highlight ? "text-white premium-shadow" : "text-foreground border border-border/60 hover:bg-accent"
            }`}
            style={highlight ? { background: "var(--gradient-gold)" } : {}}>
            {cta}
          </button>
        ) : (
          <Link href={ctaHref ?? "/signup"}
            className={`block w-full py-3.5 rounded-2xl text-sm font-semibold text-center transition-all hover:scale-[1.02] ${
              highlight ? "text-white premium-shadow" : "text-foreground border border-border/60 hover:bg-accent"
            }`}
            style={highlight ? { background: "var(--gradient-gold)" } : {}}>
            {cta}
          </Link>
        )}
      </div>
    </div>
  );
}

function CouponSection({ onApplied }: { onApplied: (c: AppliedCoupon | null) => void }) {
  const { t } = useI18n();
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function apply(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setStatus("loading");
    try {
      /* Validate (non-consuming) — the code is only redeemed on a completed payment. */
      const r = await fetch("/api/payments/validate-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken() ?? ""}` },
        body: JSON.stringify({ code: code.trim().toUpperCase(), plan: "monthly" }),
      });
      const data = await r.json() as Record<string, unknown>;
      if (r.ok) {
        const pct = data.discount_percent as number;
        setStatus("success");
        setMessage(t.premium.couponSuccess(pct));
        onApplied({ code: (data.code as string) ?? code.trim().toUpperCase(), discount_percent: pct });
      } else {
        setStatus("error");
        setMessage((data.error as string) ?? t.premium.couponInvalid);
        onApplied(null);
      }
    } catch {
      setStatus("error");
      setMessage(t.premium.couponConnError);
      onApplied(null);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 rounded-2xl border border-border/60 bg-card p-6 card-shadow">
      <h3 className="text-sm font-semibold text-ink mb-1">{t.premium.couponTitle}</h3>
      <p className="text-xs text-muted-foreground mb-4">{t.premium.couponSubtitle}</p>
      <form onSubmit={apply} className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder={t.premium.couponPlaceholder}
          className="flex-1 h-10 rounded-xl border border-border/70 bg-background px-3 text-sm font-mono focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
        />
        <button type="submit" disabled={!code || status === "loading"}
          className="px-4 h-10 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all"
          style={{ background: "var(--gradient-gold)" }}>
          {status === "loading" ? "…" : t.premium.apply}
        </button>
      </form>
      {status !== "idle" && (
        <p className={`mt-3 text-xs ${status === "success" ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>{message}</p>
      )}
    </div>
  );
}

function FAQ() {
  const { t } = useI18n();
  const items = t.premium.faq;

  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="max-w-2xl mx-auto mt-20">
      <h2 className="text-2xl font-bold text-ink text-center mb-8">{t.premium.faqTitle}</h2>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-4 text-sm font-semibold text-ink text-start gap-4">
              {item.q}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`w-4 h-4 flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}>
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {open === i && (
              <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PremiumPage() {
  const { t } = useI18n();
  const [checkoutPlan, setCheckoutPlan] = useState<PurchasablePlanId | null>(null);
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <GoldBackdrop />
      <SiteHeader />

      {checkoutPlan && <CheckoutModal plan={checkoutPlan} coupon={coupon} onClose={() => setCheckoutPlan(null)} />}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-3">{t.premium.pricing}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4">
            {t.premium.investTitle}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {t.premium.investHighlight}
            </span>
          </h1>
          <p className="text-foreground/60 max-w-lg mx-auto">
            {t.premium.headerSubtitle}
          </p>

          {/* Payment coming soon banner */}
          <div className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 text-xs font-semibold">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" />
            </svg>
            {t.premium.comingSoonBanner}
          </div>
        </div>

        {/* Pricing grid */}
        <div className="grid md:grid-cols-3 gap-6 items-start mt-8">
          <PriceCard
            title={t.premium.planFreeTitle}
            price="$0"
            period={t.premium.planFreePeriod}
            desc={t.premium.planFreeDesc}
            features={t.premium.freeFeatures}
            cta={t.premium.planFreeCta}
            ctaHref="/signup"
          />
          <PriceCard
            title={t.premium.planMonthlyTitle}
            price={formatUsd(PLANS.monthly.price)}
            originalPrice={t.premium.planMonthlyOriginal}
            period={t.premium.planMonthlyPeriod}
            desc={t.premium.planMonthlyDesc}
            features={t.premium.monthlyFeatures}
            cta={t.premium.planMonthlyCta}
            onSubscribe={() => setCheckoutPlan("monthly")}
            highlight
            badge={t.premium.planMonthlyBadge}
          />
          <PriceCard
            title={t.premium.planYearlyTitle}
            price={formatUsd(PLANS.yearly.price)}
            originalPrice={t.premium.planYearlyOriginal}
            period={t.premium.planYearlyPeriod}
            desc={t.premium.planYearlyDesc}
            features={t.premium.yearlyFeatures}
            cta={t.premium.planYearlyCta}
            onSubscribe={() => setCheckoutPlan("yearly")}
          />
        </div>

        {/* Coupon */}
        <CouponSection onApplied={setCoupon} />

        {/* Owner note */}
        <div className="max-w-lg mx-auto mt-6 rounded-2xl border border-[var(--gold-soft)]/40 p-4 text-center"
          style={{ background: "color-mix(in oklab,var(--gold) 5%,var(--beige))" }}>
          <p className="text-xs text-[var(--gold-deep)] font-medium">
            {t.premium.ownerNote1}<strong>{t.premium.ownerNoteStrong}</strong>{t.premium.ownerNote2}
          </p>
        </div>

        {/* FAQ */}
        <FAQ />
      </main>
      <SiteFooter />
    </div>
  );
}
