import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function AboutPage() {
  const { t } = useI18n();
  const ap = t.aboutPage;
  const values: [string, string][] = [
    [ap.v1Title, ap.v1Desc],
    [ap.v2Title, ap.v2Desc],
    [ap.v3Title, ap.v3Desc],
    [ap.v4Title, ap.v4Desc],
  ];
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-4">{ap.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-ink leading-tight mb-2">
          {ap.title}{" "}
          <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Easy A⁺
          </span>
        </h1>
        <div className="h-px w-24 mt-6 mb-10" style={{ background: "var(--gradient-gold)" }} />

        <div className="space-y-8 text-foreground/80 leading-relaxed">
          <p className="text-lg">
            <strong className="text-ink">Easy A⁺</strong> {ap.lead}
          </p>
          <p>{ap.p2}</p>

          <div className="rounded-2xl border border-[var(--gold-soft)]/40 p-6 md:p-8"
            style={{ background: "color-mix(in oklab,var(--gold) 5%,var(--beige))" }}>
            <h2 className="text-xl font-bold text-ink mb-4">{ap.missionTitle}</h2>
            <p>{ap.missionBody}</p>
          </div>

          <h2 className="text-2xl font-bold text-ink pt-4">{ap.buildingTitle}</h2>
          <p>{ap.buildingBody}</p>

          <h2 className="text-2xl font-bold text-ink pt-4">{ap.valuesTitle}</h2>
          <ul className="space-y-4">
            {values.map(([title, desc]) => (
              <li key={title} className="flex items-start gap-4">
                <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--gradient-gold)" }} />
                <div>
                  <strong className="text-ink">{title}.</strong>{" "}
                  <span className="text-muted-foreground">{desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-border/60 pt-8 text-sm text-muted-foreground">
            <p>{ap.footerLine}</p>
          </div>
        </div>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
