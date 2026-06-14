import { useI18n } from "@/lib/i18n/I18nProvider";
import { ECGLine, HeartIcon, CrossIcon } from "./MedicalDecor";

const PILLARS = (t: ReturnType<typeof useI18n>["t"]) => [
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-7 h-7">
        <path d="M16 4c-3 0-5 2-5 5 0 1 .3 2 1 2.8C10.5 13 9 15 9 17.5c0 2.5 1.8 4.5 4.3 4.8.3 2 2 3.5 4 3.5s3.7-1.5 4-3.5c2.5-.3 4.3-2.3 4.3-4.8 0-2.5-1.5-4.5-3-5.7.7-.8 1-1.8 1-2.8 0-3-2-5-5-5z" />
        <path d="M13 13h2M17 13h2M13 17h2M17 17h2M16 7v2" strokeLinecap="round" />
      </svg>
    ),
    title: t.about.v1,
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-7 h-7">
        <rect x="4" y="4" width="24" height="24" rx="4" />
        <path d="M9 12h14M9 16h10M9 20h7" strokeLinecap="round" />
      </svg>
    ),
    title: t.about.v2,
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-7 h-7">
        <circle cx="16" cy="16" r="12" />
        <path d="M16 8v8l5 3" strokeLinecap="round" />
      </svg>
    ),
    title: t.about.v3,
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-7 h-7">
        <path d="M5 27L11 21M11 5l10 10-3 3 2 8-8-2-3 3L5 7l6 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: t.about.v4,
  },
];

export function AboutSection() {
  const { t } = useI18n();

  return (
    <section id="about" className="relative scroll-mt-24 py-24 lg:py-32 border-t border-border/60 overflow-hidden">
      {/* Subtle decorative accents */}
      <CrossIcon className="absolute top-12 end-12 w-10 h-10 text-[var(--gold-soft)] opacity-20 hidden lg:block" />
      <HeartIcon className="absolute bottom-16 start-12 w-8 h-8 text-[var(--gold-soft)] opacity-15 hidden lg:block pulse-gold" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left: text */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-4">
              {t.about.title}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-ink leading-[1.18]">
              {t.about.lead}
            </h2>
            <ECGLine className="w-32 h-6 text-[var(--gold)] mt-7 mb-7 opacity-80" />
            <p className="text-foreground/75 leading-[1.95] text-[1.05rem] mb-5">
              {t.about.p1}
            </p>
            <p className="text-foreground/75 leading-[1.95] text-[1.05rem] mb-10">
              {t.about.p2}
            </p>

            {/* Mission block */}
            <div
              className="relative rounded-2xl p-6 overflow-hidden border border-[var(--gold-soft)]/40"
              style={{ background: "linear-gradient(135deg, color-mix(in oklab,var(--gold) 7%,var(--card)), var(--beige))" }}
            >
              <div
                aria-hidden
                className="absolute top-0 end-0 w-24 h-24 opacity-40 pointer-events-none"
                style={{ background: "radial-gradient(circle at top right, color-mix(in oklab, var(--gold) 30%, transparent), transparent 70%)" }}
              />
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold-deep)] font-semibold mb-2">
                {t.about.mission}
              </p>
              <p className="text-foreground/85 leading-[1.85] text-[0.97rem]">
                {t.about.missionBody}
              </p>
            </div>
          </div>

          {/* Right: pillars grid */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground font-medium mb-6">
              {t.about.values}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {PILLARS(t).map((p, i) => (
                <div
                  key={i}
                  className="group rounded-2xl border border-border/60 bg-card p-6 soft-shadow hover:card-shadow hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span
                    className="inline-flex w-12 h-12 rounded-xl items-center justify-center text-[var(--gold-deep)] mb-4"
                    style={{ background: "linear-gradient(135deg, color-mix(in oklab,var(--gold) 10%,var(--card)), var(--beige))" }}
                  >
                    {p.icon}
                  </span>
                  <p className="text-sm text-foreground/80 leading-relaxed font-medium">{p.title}</p>
                  {/* ECG mini underline */}
                  <svg
                    viewBox="0 0 80 8"
                    className="mt-4 w-16 h-2 text-[var(--gold-soft)] opacity-60 group-hover:opacity-100 transition-opacity"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.8"
                  >
                    <path d="M0 4L22 4L28 1L33 7L38 0.5L43 7.5L48 4L80 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { n: "12+", l: t.hero.stat1l },
                { n: "8", l: t.hero.stat2l },
                { n: "2026", l: t.hero.stat3l },
              ].map((s) => (
                <div key={s.n} className="text-center rounded-2xl border border-border/60 bg-card/80 py-5 soft-shadow">
                  <div className="text-2xl font-bold gold-text font-display">{s.n}</div>
                  <div className="text-[0.68rem] text-muted-foreground mt-1 tracking-wide">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
