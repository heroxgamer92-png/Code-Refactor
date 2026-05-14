import { Link } from "wouter";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { HeartIcon, LungIcon } from "./MedicalDecor";

/**
 * Scalable navigation card registry.
 * To add a new page: just add an entry to CARD_DEFS below — no redesign needed.
 */
interface CardDef {
  key: "notebooklm" | "summaries" | "ai" | "study" | "productivity" | "future";
  to?: string;
  available: boolean;
  featured?: boolean;
  icon: React.ReactNode;
  /** Decorative mini-ECG color accent */
  accent?: string;
}

const IconBrain = (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 10c-4 0-7 3-7 7 0 1.5.5 3 1.4 4.2C11.7 22.6 10 25 10 28c0 3.3 2.5 6 5.7 6.4.5 2.6 2.8 4.6 5.6 4.6 1.5 0 2.9-.6 3.9-1.6V10.6C24.3 10.2 22.2 10 19 10z" />
    <path d="M29 10c4 0 7 3 7 7 0 1.5-.5 3-1.4 4.2 1.7 1.4 3.4 3.8 3.4 6.8 0 3.3-2.5 6-5.7 6.4-.5 2.6-2.8 4.6-5.6 4.6-1.5 0-2.9-.6-3.9-1.6V10.6c.9-.4 3-.6 6.2-.6z" />
    <path d="M19 18h2M27 18h2M19 24h2M27 24h2M19 30h2M27 30h2" />
  </svg>
);
const IconBook = (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 10c4 0 10 1 14 4v26c-4-3-10-4-14-4V10z" />
    <path d="M38 10c-4 0-10 1-14 4v26c4-3 10-4 14-4V10z" />
    <path d="M14 16h7M14 21h7M14 26h7M27 16h7M27 21h7M27 26h7" />
  </svg>
);
const IconChip = (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="14" y="14" width="20" height="20" rx="3" />
    <rect x="20" y="20" width="8" height="8" rx="1" />
    <path d="M14 19h-4M14 24h-4M14 29h-4M34 19h4M34 24h4M34 29h4M19 14v-4M24 14v-4M29 14v-4M19 34v4M24 34v4M29 34v4" />
  </svg>
);
const IconFlask = (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 8h10M21 8v9L13 32a4 4 0 003.5 6h15a4 4 0 003.5-6L27 17V8" />
    <path d="M17 26h14" />
    <circle cx="20" cy="32" r="1.2" fill="currentColor" />
    <circle cx="26" cy="30" r="1.2" fill="currentColor" />
    <circle cx="23" cy="34" r="0.8" fill="currentColor" />
  </svg>
);
const IconSpark = (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 8v8M24 32v8M8 24h8M32 24h8M13.4 13.4l5.7 5.7M28.9 28.9L35 35M35 13l-5.7 5.7M19.1 28.9L13 35" />
    <circle cx="24" cy="24" r="4.5" />
    <circle cx="24" cy="24" r="1.5" fill="currentColor" />
  </svg>
);
const IconCompass = (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="24" r="17" />
    <circle cx="24" cy="24" r="3" />
    <path d="M24 7v4M24 37v4M7 24h4M37 24h4" />
    <path d="M29 19l-2 10-10 2 2-10 10-2z" />
  </svg>
);

const CARD_DEFS: CardDef[] = [
  { key: "notebooklm", to: "/#article", icon: IconBrain, available: true, featured: true, accent: "oklch(0.82 0.11 80)" },
  { key: "summaries",  icon: IconBook,    available: false, accent: "oklch(0.72 0.09 260)" },
  { key: "ai",         icon: IconChip,    available: false, accent: "oklch(0.68 0.12 200)" },
  { key: "study",      icon: IconFlask,   available: false, accent: "oklch(0.70 0.10 150)" },
  { key: "productivity",icon: IconSpark,  available: false, accent: "oklch(0.75 0.13 50)"  },
  { key: "future",     icon: IconCompass, available: false, accent: "oklch(0.78 0.08 300)" },
];

function MiniECG() {
  return (
    <svg
      viewBox="0 0 200 14"
      className="absolute bottom-3 start-7 end-7 w-[calc(100%-3.5rem)] h-3 opacity-40 group-hover:opacity-80 transition-opacity duration-500"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 7L60 7L70 2L78 12L86 1L94 13L102 7L200 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NavigationCards() {
  const { t } = useI18n();

  return (
    <section id="hub" className="relative scroll-mt-20 py-20 lg:py-28 border-t border-border/60 overflow-hidden">
      {/* Decorative medical icons */}
      <LungIcon className="absolute top-10 end-8 w-10 h-10 text-[var(--gold-soft)] opacity-15 hidden lg:block" />
      <HeartIcon className="absolute bottom-10 start-8 w-8 h-8 text-[var(--gold-soft)] opacity-20 hidden lg:block pulse-gold" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="text-center mb-14 lg:mb-18">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--gold-deep)] font-semibold mb-4">
            {t.hub.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-ink leading-[1.15]">
            {t.hub.title}
          </h2>
          <div className="gold-rule w-36 mx-auto mt-6 mb-6" />
          <p className="text-foreground/65 max-w-2xl mx-auto leading-relaxed text-[1.02rem]">
            {t.hub.subtitle}
          </p>
        </div>

        {/* Card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {CARD_DEFS.map((c) => {
            const data = t.hub.cards[c.key];

            const inner = (
              <div
                className={[
                  "group relative rounded-[1.5rem] p-7 lg:p-8 border h-full overflow-hidden",
                  "transition-all duration-500 flex flex-col",
                  c.available
                    ? "bg-card/95 border-border/70 card-shadow hover:premium-shadow hover:-translate-y-2 cursor-pointer"
                    : "bg-card/65 border-border/45 soft-shadow opacity-80 hover:opacity-100",
                  c.featured ? "ring-1 ring-[var(--gold-soft)]/50" : "",
                ].join(" ")}
              >
                {/* Radial corner glow */}
                <div
                  aria-hidden
                  className="absolute -top-px -end-px w-28 h-28 pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at top right, color-mix(in oklab, ${c.accent ?? "var(--gold)"} 20%, transparent), transparent 65%)`,
                  }}
                />
                {/* Interactive spotlight */}
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: `radial-gradient(400px circle at 50% 0%, color-mix(in oklab, ${c.accent ?? "var(--gold)"} 6%, transparent), transparent 70%)`,
                  }}
                />

                {/* Icon + tag row */}
                <div className="relative flex items-start justify-between mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center border border-[var(--gold-soft)]/40 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(150deg, color-mix(in oklab, ${c.accent ?? "var(--gold)"} 9%, white), var(--beige))`,
                      color: c.accent ?? "var(--gold-deep)",
                    }}
                  >
                    <span className="w-8 h-8 block">{c.icon}</span>
                  </div>
                  <span
                    className={[
                      "text-[0.62rem] uppercase tracking-[0.22em] font-semibold px-2.5 py-1 rounded-full",
                      c.featured
                        ? "text-white"
                        : "text-[var(--gold-deep)] bg-[var(--beige)] border border-[var(--gold-soft)]/40",
                    ].join(" ")}
                    style={c.featured ? { background: "var(--gradient-gold)" } : undefined}
                  >
                    {data.tag}
                  </span>
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-bold text-ink leading-snug mb-3 flex-shrink-0">
                  {data.title}
                </h3>
                <p className="relative text-[0.95rem] text-foreground/68 leading-[1.85] flex-1">
                  {data.desc}
                </p>

                {/* CTA link */}
                <div className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: c.accent ?? "var(--gold-deep)" }}>
                  {c.available ? t.hub.open : t.hub.explore}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Decorative ECG bottom line */}
                <MiniECG />
              </div>
            );

            return c.to && c.available ? (
              <a
                key={c.key}
                href={c.to}
                onClick={(e) => {
                  if (c.to?.includes("#")) {
                    e.preventDefault();
                    const id = c.to.split("#")[1];
                    const el = document.getElementById(id);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    else window.location.href = c.to!;
                  }
                }}
                className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] rounded-[1.5rem]"
              >
                {inner}
              </a>
            ) : (
              <div key={c.key} aria-disabled className="h-full">
                {inner}
              </div>
            );
          })}
        </div>

        {/* "Add a new card" hint for developer */}
        <p className="mt-8 text-center text-xs text-muted-foreground/60">
          {/* To add a new page card, add an entry to CARD_DEFS in NavigationCards.tsx */}
        </p>
      </div>
    </section>
  );
}
