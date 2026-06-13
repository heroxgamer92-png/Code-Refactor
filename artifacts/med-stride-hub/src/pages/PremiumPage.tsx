import { useState } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";

const MONTHLY_FEATURES = [
  "Unlimited AI Study Flow sessions",
  "Smart Study Planner (AI scheduling)",
  "Study Twin — AI tutor & debate partner",
  "Exam Panic Mode — rapid prep summaries",
  "Progress tracking & analytics",
  "Personal learning insights",
  "Priority support",
];

const YEARLY_FEATURES = [
  "Everything in Monthly Premium",
  "Best value — save 17% vs monthly",
  "Early access to all new features",
  "Beta tester status",
  "Exclusive premium badge",
  "Extended analytics history",
];

const FREE_FEATURES = [
  "Flashcard decks & spaced repetition",
  "AI Chat Assistant (limited)",
  "Community Forum access",
  "Focus Mode (Pomodoro timer)",
  "Basic dashboard & progress tracking",
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

/* ── Checkout placeholder modal ────────────────────────── */
function CheckoutModal({ plan, onClose }: { plan: "monthly" | "yearly"; onClose: () => void }) {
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
            {plan === "monthly" ? "Monthly Premium — $3/mo" : "Yearly Premium — $30/yr"}
          </h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            Payment integration is coming very soon. We're finalizing our secure checkout with Stripe and Paymob to support global payments.
          </p>

          <div className="rounded-2xl border border-border/50 bg-muted/30 p-4 mb-6 text-start">
            <p className="text-xs font-semibold text-ink mb-2 uppercase tracking-wider">What's included</p>
            <ul className="space-y-1.5">
              {(plan === "monthly" ? MONTHLY_FEATURES : YEARLY_FEATURES).slice(0, 4).map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-foreground/75">
                  <span className="text-[var(--gold-deep)]"><CheckIcon /></span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 p-3.5 mb-6">
            <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">
              🔔 Get notified when payments go live — join the waitlist below.
            </p>
          </div>

          <div className="space-y-3">
            <Link href="/signup"
              className="block w-full py-3 rounded-2xl text-white text-sm font-semibold text-center transition-all hover:scale-[1.02]"
              style={{ background: "var(--gradient-gold)" }}>
              Create free account now →
            </Link>
            <button onClick={onClose}
              className="block w-full py-3 rounded-2xl border border-border/60 text-sm font-medium text-foreground/80 hover:bg-accent transition-colors">
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PriceCard({
  title, price, originalPrice, period, desc, features, cta, ctaHref, onSubscribe, highlight, badge,
}: {
  title: string; price: string; originalPrice?: string; period: string; desc: string;
  features: string[]; cta: string; ctaHref?: string; onSubscribe?: () => void; highlight?: boolean; badge?: string;
}) {
  return (
    <div className={`relative rounded-3xl flex flex-col h-full transition-all duration-300 ${
      highlight
        ? "border-2 border-[var(--gold-soft)] premium-shadow scale-[1.02] md:scale-[1.04]"
        : "border border-border/60 card-shadow hover:premium-shadow hover:-translate-y-1"
    }`}
      style={highlight
        ? { background: "linear-gradient(145deg, var(--beige), color-mix(in oklab, var(--gold) 7%, white))" }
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

function CouponSection() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function apply(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setStatus("loading");
    try {
      const r = await fetch("/api/auth/apply-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("zm_auth_token") ?? ""}` },
        body: JSON.stringify({ code: code.trim().toUpperCase() }),
      });
      const data = await r.json() as Record<string, unknown>;
      if (r.ok) {
        setStatus("success");
        setMessage(`Coupon applied! You now have ${data.discount_percent as number}% off your Monthly Premium.`);
      } else {
        setStatus("error");
        setMessage((data.error as string) ?? "Invalid or already-used coupon code.");
      }
    } catch {
      setStatus("error");
      setMessage("Connection error. Please try again.");
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 rounded-2xl border border-border/60 bg-card p-6 card-shadow">
      <h3 className="text-sm font-semibold text-ink mb-1">Have a discount code?</h3>
      <p className="text-xs text-muted-foreground mb-4">Discount codes apply to the Monthly Premium plan only.</p>
      <form onSubmit={apply} className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="e.g. EASYA5012A4"
          className="flex-1 h-10 rounded-xl border border-border/70 bg-background px-3 text-sm font-mono focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
        />
        <button type="submit" disabled={!code || status === "loading"}
          className="px-4 h-10 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all"
          style={{ background: "var(--gradient-gold)" }}>
          {status === "loading" ? "…" : "Apply"}
        </button>
      </form>
      {status !== "idle" && (
        <p className={`mt-3 text-xs ${status === "success" ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>{message}</p>
      )}
    </div>
  );
}

function FAQ() {
  const items = [
    { q: "Can I cancel anytime?", a: "Yes. Cancel your subscription at any time with no penalties. You'll keep Premium access until the end of your billing period." },
    { q: "Do discount codes work on yearly plans?", a: "No — discount codes are valid for the Monthly Premium plan only. They cannot be applied to the Yearly plan." },
    { q: "What's the difference between free and premium?", a: "Free gives you access to core tools like flashcards, AI chat, and the forum. Premium unlocks all four AI tools (Study Flow, Smart Planner, Study Twin, Exam Panic Mode) plus advanced analytics." },
    { q: "Is my data safe?", a: "Absolutely. We never sell your data. Everything is encrypted and stored securely. You can delete your account and all associated data at any time." },
    { q: "When will payments launch?", a: "We're finalizing our payment integration with Stripe and Paymob to support global students. You'll be notified as soon as checkout goes live." },
  ];

  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="max-w-2xl mx-auto mt-20">
      <h2 className="text-2xl font-bold text-ink text-center mb-8">Frequently asked questions</h2>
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
  const [checkoutPlan, setCheckoutPlan] = useState<"monthly" | "yearly" | null>(null);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <GoldBackdrop />
      <SiteHeader />

      {checkoutPlan && <CheckoutModal plan={checkoutPlan} onClose={() => setCheckoutPlan(null)} />}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-3">Pricing</p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4">
            Invest in your{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              grades.
            </span>
          </h1>
          <p className="text-foreground/60 max-w-lg mx-auto">
            Start free and upgrade when you're ready. No hidden fees, no long-term commitment required.
          </p>

          {/* Payment coming soon banner */}
          <div className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 text-xs font-semibold">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" />
            </svg>
            Payment integration coming soon — get notified at launch
          </div>
        </div>

        {/* Pricing grid */}
        <div className="grid md:grid-cols-3 gap-6 items-start mt-8">
          <PriceCard
            title="Free"
            price="$0"
            period="forever"
            desc="Everything you need to get started with smart studying."
            features={FREE_FEATURES}
            cta="Create free account"
            ctaHref="/signup"
          />
          <PriceCard
            title="Monthly Premium"
            price="$3"
            originalPrice="$6/month"
            period="month"
            desc="Full access to all AI tools, billed monthly."
            features={MONTHLY_FEATURES}
            cta="Get Monthly Premium"
            onSubscribe={() => setCheckoutPlan("monthly")}
            highlight
            badge="50% Launch Discount"
          />
          <PriceCard
            title="Yearly Premium"
            price="$30"
            originalPrice="$50/year"
            period="year"
            desc="The best value. Full access, billed annually."
            features={YEARLY_FEATURES}
            cta="Get Yearly Premium"
            onSubscribe={() => setCheckoutPlan("yearly")}
          />
        </div>

        {/* Coupon */}
        <CouponSection />

        {/* Owner note */}
        <div className="max-w-lg mx-auto mt-6 rounded-2xl border border-[var(--gold-soft)]/40 p-4 text-center"
          style={{ background: "color-mix(in oklab,var(--gold) 5%,var(--beige))" }}>
          <p className="text-xs text-[var(--gold-deep)] font-medium">
            👑 The platform owner automatically receives <strong>Lifetime Premium Access</strong> at no cost.
          </p>
        </div>

        {/* FAQ */}
        <FAQ />
      </main>
      <SiteFooter />
    </div>
  );
}
