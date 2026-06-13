import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { GoldBackdrop } from "@/components/GoldBackdrop";

export function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-16 lg:py-24 article-prose">
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-4">Legal</p>
        <h1 className="text-4xl font-bold text-ink">Terms of Service</h1>
        <div className="h-px w-24 mt-6 mb-6" style={{ background: "var(--gradient-gold)" }} />
        <p className="text-sm text-muted-foreground mb-10">Last updated: June 13, 2026</p>

        <h2 className="text-2xl font-bold text-ink mt-10">1. Nature of Content</h2>
        <p>Easy A⁺ provides educational content for academic study purposes. Nothing on this platform constitutes professional medical advice, clinical guidance, or a substitute for qualified professional consultation.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">2. Account Responsibility</h2>
        <p>You are responsible for maintaining the security of your account credentials. Easy A⁺ is not liable for any unauthorized access resulting from your failure to keep credentials secure.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">3. Intellectual Property</h2>
        <p>All content, designs, and code are the intellectual property of Easy A⁺. You may reference content for personal, non-commercial study purposes with clear attribution. Republication without permission is prohibited.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">4. Acceptable Use</h2>
        <p>You agree not to use this platform for any unlawful purpose, to impersonate others, to scrape or harvest data, or to interfere with the platform's operation.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">5. Subscriptions & Refunds</h2>
        <p>Premium subscriptions are billed in advance. You may cancel at any time and retain access until the end of your billing period. Refunds are evaluated on a case-by-case basis for exceptional circumstances.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">6. Modifications</h2>
        <p>We reserve the right to update these Terms at any time. Continued use of Easy A⁺ after updates constitutes acceptance of the revised Terms. Material changes will be communicated via the platform.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">7. Contact</h2>
        <p>For questions about these Terms, contact us via the <a href="/contact" className="text-[var(--gold-deep)] hover:underline">Contact page</a>.</p>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
