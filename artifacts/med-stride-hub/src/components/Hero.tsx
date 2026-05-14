import { useEffect, useRef, useState } from "react";
import brandHero from "@/assets/brand-hero.png";
import { ECGLine, HeartIcon } from "./MedicalDecor";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Link } from "wouter";

export function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fade = Math.max(0, 1 - scrollY / 600);
  const translate = Math.min(60, scrollY * 0.18);

  return (
    <section ref={ref} className="relative overflow-hidden pt-10 lg:pt-14">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-40 start-0 w-[40rem] h-[40rem] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--gold-soft), transparent 70%)" }}
        />
        <div
          className="absolute top-20 end-0 w-[30rem] h-[30rem] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--beige), transparent 70%)" }}
        />
      </div>

      <HeartIcon className="absolute top-32 start-10 w-8 h-8 text-[var(--gold-soft)] opacity-25 hidden lg:block pulse-gold" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 lg:pb-24 relative">
        <div
          className="relative mx-auto w-full max-w-6xl will-change-transform"
          style={{
            opacity: fade,
            transform: `translate3d(0, -${translate}px, 0)`,
            transition: "opacity 200ms linear",
          }}
        >
          <div
            className="absolute -inset-8 rounded-[2.5rem] opacity-30 blur-3xl pointer-events-none"
            style={{ background: "var(--gradient-gold)" }}
          />
          <div className="relative rounded-[2rem] overflow-hidden bg-white premium-shadow border border-border/60">
            <img
              src={brandHero}
              alt="zIAd's MED — AI tools for medical students"
              width={1916}
              height={920}
              loading="eager"
              decoding="async"
              className="block w-full h-auto"
            />
          </div>
        </div>

        <div className="mt-12 lg:mt-16 text-center fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--beige)] border border-[var(--gold-soft)]/40 text-xs tracking-wider text-[var(--gold-deep)] font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] pulse-gold" />
            {t.hero.eyebrow}
          </div>

          <h1 className="font-bold text-ink leading-[1.15] text-3xl md:text-5xl lg:text-[3.4rem] max-w-4xl mx-auto">
            {t.hero.title1}{" "}
            <span className="gold-text font-display italic">{t.hero.title2}</span>
            <br />
            <span className="text-foreground/70 text-2xl md:text-3xl lg:text-4xl font-display italic">
              {t.hero.title3}
            </span>
          </h1>

          <ECGLine className="w-48 h-8 text-[var(--gold)] mx-auto my-8 opacity-80" />

          <p className="text-base md:text-lg text-foreground/70 leading-[1.85] max-w-2xl mx-auto">
            {t.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#hub"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold premium-shadow hover:scale-[1.02] transition-transform"
              style={{ background: "var(--gradient-gold)" }}
            >
              {t.hero.primary}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-foreground/85 font-medium border border-border hover:border-[var(--gold-soft)] hover:text-foreground transition-colors"
            >
              {t.hero.secondary}
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-xs text-muted-foreground">
            <div className="text-center">
              <div className="text-2xl font-bold text-ink font-display">{t.hero.stat1}</div>
              <div className="mt-1">{t.hero.stat1l}</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-ink font-display">{t.hero.stat2}</div>
              <div className="mt-1">{t.hero.stat2l}</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-ink font-display">{t.hero.stat3}</div>
              <div className="mt-1">{t.hero.stat3l}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
