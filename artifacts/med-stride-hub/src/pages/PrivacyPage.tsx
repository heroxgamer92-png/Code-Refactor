import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function PrivacyPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-16 lg:py-24 article-prose">
        <Breadcrumb items={[{ label: t.legal.privacyBreadcrumbHome, to: "/" }, { label: t.legal.privacyBreadcrumbCurrent }]} />
        <h1 className="mt-6 text-4xl font-bold text-ink">{t.legal.privacyTitle}</h1>
        <div className="gold-rule w-32 mt-6 mb-8" />
        <p className="text-sm text-muted-foreground">{t.legal.privacyUpdated}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.privacyCollectTitle}</h2>
        <p>{t.legal.privacyCollectBody}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.privacyCookiesTitle}</h2>
        <p>{t.legal.privacyCookiesBody}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.privacyAdsTitle}</h2>
        <p>{t.legal.privacyAdsBody}</p>

        <h2 className="text-2xl font-bold text-ink mt-10">{t.legal.privacyRightsTitle}</h2>
        <p>{t.legal.privacyRightsBodyPrefix}<a href="/contact">{t.legal.contactLink}</a>{t.legal.privacyRightsBodySuffix}</p>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
