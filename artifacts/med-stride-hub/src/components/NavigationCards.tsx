import { Link } from "wouter";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { HeartIcon, LungIcon } from "./MedicalDecor";

interface CardDef {
  key: "notebooklm" | "summaries" | "ai" | "study" | "productivity" | "future";
  to?: string;
  icon: React.ReactNode;
  available: boolean;
  featured?: boolean;
}

const Icon = {
  brain: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 10c-4 0-7 3-7 7 0 1.5.5 3 1.4 4.2C11.7 22.6 10 25 10 28c0 3.3 2.5 6 5.7 6.4.5 2.6 2.8 4.6 5.6 4.6 1.5 0 2.9-.6 3.9-1.6V10.6C24.3 10.2 22.2 10 19 10z" />
      <path d="M29 10c4 0 7 3 7 7 0 1.5-.5 3-1.4 4.2 1.7 1.4 3.4 3.8 3.4 6.8 0 3.3-2.5 6-5.7 6.4-.5 2.6-2.8 4.6-5.6 4.6-1.5 0-2.9-.6-3.9-1.6V10.6c.9-.4 3-.6 6.2-.6z" />
      <path d="M19 18h2M27 18h2M19 24h2M27 24h2M19 30h2M27 30h2" />
    </svg>
  ),
  flask: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 8h10M21 8v9L13 32a4 4 0 003.5 6h15a4 4 0 003.5-6L27 17V8" />
      <path d="M17 26h14" />
      <circle cx="20" cy="32" r="1" />
      <circle cx="26" cy="30" r="1" />
    </svg>
  ),
  chip: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="14" y="14" width="20" height="20" rx="3" />
      <rect x="20" y="20" width="8" height="8" rx="1" />
      <path d="M14 19h-4M14 24h-4M14 29h-4M34 19h4M34 24h4M34 29h4M19 14v-4M24 14v-4M29 14v-4M19 34v4M24 34v4M29 34v4" />
    </svg>
  ),
  book: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 10c4 0 10 1 14 4v26c-4-3-10-4-14-4V10z" />
      <path d="M38 10c-4 0-10 1-14 4v26c4-3 10-4 14-4V10z" />
      <path d="M14 16h7M14 21h7M14 26h7M27 16h7M27 21h7M27 26h7" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 8v8M24 32v8M8 24h8M32 24h8M13 13l5.5 5.5M29.5 29.5L35 35M35 13l-5.5 5.5M18.5 29.5L13 35" />
      <circle cx="24" cy="24" r="4" />
    </svg>
  ),
  compass: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="16" />
      <path d="M28 20l-2 8-8 2 2-8 8-2z" />
      <circle cx="24" cy="24" r="1.5" fill="currentColor" />
    </svg>
  ),
};

const CARDS: CardDef[] = [
  { key: "notebooklm", to: "/", icon: Icon.brain, available: true, featured: true },
  { key: "summaries", icon: Icon.book, available: false },
  { key: "ai", icon: Icon.chip, available: false },
  { key: "study", icon: Icon.flask, available: false },
  { key: "productivity", icon: Icon.spark, available: false },
  { key: "future", icon: Icon.compass, available: false },
];

export function NavigationCards() {
  const { t } = useI18n();

  return (
    <section id="hub" className="relative scroll-mt-24 py-20 lg:py-28 border-t border-border/60">
      <LungIcon className="absolute top-10 end-8 w-10 h-10 text-[var(--gold-soft)] opacity-20 hidden lg:block" />
      <HeartIcon className="absolute bottom-10 start-8 w-8 h-8 text-[var(--gold-soft)] opacity-25 hidden lg:block pulse-gold" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-deep)] font-medium mb-3">
            {t.hub.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-ink">
            {t.hub.title}
          </h2>
          <div className="gold-rule w-32 mx-auto mt-6" />
          <p className="mt-6 text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            {t.hub.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {CARDS.map((c) => {
            const data = t.hub.cards[c.key];
            const inner = (
              <div
                className={
                  "group relative rounded-[1.4rem] p-7 lg:p-8 border overflow-hidden h-full transition-all duration-500 " +
                  (c.available
                    ? "bg-card/90 border-border/70 card-shadow hover:premium-shadow hover:-translate-y-1.5 cursor-pointer"
                    : "bg-card/70 border-border/50 soft-shadow") +
                  (c.featured ? " ring-1 ring-[var(--gold-soft)]/60" : "")
                }
              >
                <div
                  aria-hidden
                  className="absolute -top-px -end-px w-24 h-24 opacity-60 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at top right, color-mix(in oklab, var(--gold) 25%, transparent), transparent 60%)",
                  }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), color-mix(in oklab, var(--gold) 8%, transparent), transparent 60%)",
                  }}
                />

                <div className="relative flex items-start justify-between mb-7">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-[var(--gold-deep)] border border-[var(--gold-soft)]/50"
                    style={{ background: "linear-gradient(160deg, color-mix(in oklab, var(--gold) 8%, white), color-mix(in oklab, var(--beige) 60%, white))" }}
                  >
                    <span className="w-8 h-8 block">{c.icon}</span>
                  </div>
                  <span
                    className={
                      "text-[0.62rem] uppercase tracking-[0.22em] font-semibold px-2.5 py-1 rounded-full " +
                      (c.featured
                        ? "text-white"
                        : "text-[var(--gold-deep)] bg-[var(--beige)] border border-[var(--gold-soft)]/40")
                    }
                    style={c.featured ? { background: "var(--gradient-gold)" } : undefined}
                  >
                    {data.tag}
                  </span>
                </div>

                <h3 className="relative text-xl font-bold text-ink leading-snug">
                  {data.title}
                </h3>
                <p className="relative mt-3 text-[0.95rem] text-foreground/70 leading-[1.85]">
                  {data.desc}
                </p>

                <div className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold-deep)]">
                  {c.available ? t.hub.open : t.hub.explore}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <svg
                  viewBox="0 0 200 14"
                  className="absolute bottom-3 start-7 end-7 w-[calc(100%-3.5rem)] h-3 text-[var(--gold-soft)] opacity-50 group-hover:opacity-90 transition-opacity"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path d="M0 7 L60 7 L70 2 L78 12 L86 1 L94 13 L102 7 L200 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            );

            return c.to && c.available ? (
              <Link key={c.key} href={c.to} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] rounded-[1.4rem]">
                {inner}
              </Link>
            ) : (
              <div key={c.key} aria-disabled className="h-full">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
