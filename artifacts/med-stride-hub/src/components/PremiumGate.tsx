import type { ReactNode } from "react";
import { Link } from "wouter";
import { useAuth } from "@/lib/auth/AuthContext";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { CrownIcon } from "@/components/ToolIcons";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

/**
 * Gate a premium-only tool behind an active subscription.
 *
 * Premium members (including the owner, who is lifetime premium) see the wrapped
 * content prefixed by a "Premium unlocked" banner. Everyone else sees an upgrade
 * prompt that links to /premium — the wrapped content is never rendered for them.
 */
export function PremiumGate({ toolName, children }: { toolName: string; children: ReactNode }) {
  const { isPremium } = useAuth();
  const { t } = useI18n();
  const g = t.premiumGate;

  if (isPremium) {
    return (
      <>
        <div
          className="flex items-center gap-3 rounded-2xl border border-[var(--gold-soft)]/60 px-5 py-3.5 mb-8"
          style={{ background: "color-mix(in oklab,var(--gold) 8%,var(--beige))" }}
        >
          <span className="w-9 h-9 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ background: "var(--gradient-gold)" }}>
            <CrownIcon className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--gold-deep)]">{g.unlockedBadge}</p>
            <p className="text-sm text-foreground/80">{g.unlockedNote(toolName)}</p>
          </div>
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="rounded-3xl border border-[var(--gold-soft)]/60 bg-card p-8 md:p-12 relative overflow-hidden text-center max-w-2xl mx-auto card-shadow">
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "var(--gradient-gold)" }} />
      <div className="flex justify-center mb-5">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white" style={{ background: "var(--gradient-gold)" }}>
          <CrownIcon className="w-8 h-8" />
        </div>
      </div>
      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-[var(--gold-deep)] mb-3" style={{ background: "color-mix(in oklab,var(--gold) 12%,white)" }}>
        {g.lockBadge}
      </span>
      <h2 className="text-2xl md:text-3xl font-bold text-ink mb-3">{g.lockTitle(toolName)}</h2>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">{g.lockBody}</p>
      <ul className="text-left max-w-sm mx-auto space-y-2.5 mb-8">
        {g.lockFeatures.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
            <span className="text-[var(--gold-deep)] mt-0.5"><CheckIcon /></span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/premium" className="px-6 py-3 rounded-xl text-white text-sm font-semibold shadow-sm" style={{ background: "var(--gradient-gold)" }}>
          {g.lockCta}
        </Link>
        <Link href="/dashboard" className="px-6 py-3 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent">
          {g.lockBack}
        </Link>
      </div>
    </div>
  );
}
