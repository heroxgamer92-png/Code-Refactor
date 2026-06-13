import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function TermsPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-16 lg:py-24 article-prose">
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-4">{t.legal.eyebrow}</p>
        <h1 className="text-4xl font-bold text-ink">{t.legal.termsTitle}</h1>
        <div className="h-px w-24 mt-6 mb-6" style={{ background: "var(--gradient-gold)" }} />
        <p className="text-sm text-muted-foreground mb-10">{t.legal.termsUpdated}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.termsS1Title}</h2>
        <p>{t.legal.termsS1Body}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.termsS2Title}</h2>
        <p>{t.legal.termsS2Body}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.termsS3Title}</h2>
        <p>{t.legal.termsS3Body}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.termsS4Title}</h2>
        <p>{t.legal.termsS4Body}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.termsS5Title}</h2>
        <p>{t.legal.termsS5Body}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.termsS6Title}</h2>
        <p>{t.legal.termsS6Body}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.termsS7Title}</h2>
        <p>{t.legal.termsS7BodyPrefix}<a href="/contact" className="text-[var(--gold-deep)] hover:underline">{t.legal.contactPage}</a>{t.legal.termsS7BodySuffix}</p>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
