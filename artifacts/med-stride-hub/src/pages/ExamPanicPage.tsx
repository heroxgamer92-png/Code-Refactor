import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { ExamPanicIcon, AIAssistantIcon, FocusIcon, RocketIcon } from "@/components/ToolIcons";
import { useI18n } from "@/lib/i18n/I18nProvider";

const FEATURE_ICONS = [
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>,
  <AIAssistantIcon className="w-6 h-6" />,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></svg>,
  <FocusIcon className="w-6 h-6" />,
];

function MockPanicOutput() {
  const { t } = useI18n();
  const te = t.examPanic;
  return (
    <div className="rounded-2xl border border-rose-100 dark:border-rose-900/30 bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-950/20 dark:to-red-950/20 overflow-hidden">
      <div className="h-1 bg-rose-400" />
      <div className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest">{te.mockActive}</span>
          <span className="text-[0.65rem] px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">{te.mockTopic}</span>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 p-4">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--gold-deep)] mb-2">{te.highYieldTitle}</p>
            <ul className="text-xs space-y-1.5 text-foreground/80">
              {te.highYield.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 p-4">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-rose-500 mb-2">{te.pitfallsTitle}</p>
            <ul className="text-xs space-y-1.5 text-foreground/80">
              {te.pitfalls.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 p-4">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-purple-500 mb-2">{te.mnemonicTitle}</p>
            <p className="text-xs text-foreground/80"><strong>{te.mnemonicLabel}</strong> {te.mnemonicBody}</p>
          </div>
        </div>
        <p className="text-[0.65rem] text-muted-foreground mt-4 text-center">{te.previewNote}</p>
      </div>
    </div>
  );
}

export function ExamPanicPage() {
  const { t } = useI18n();
  const te = t.examPanic;
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose-200 bg-rose-50 dark:bg-rose-950/20 dark:border-rose-800 text-xs font-semibold text-rose-600 dark:text-rose-400 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
            {te.phase}
          </span>
        </div>

        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center bg-rose-100 dark:bg-rose-950/30">
              <ExamPanicIcon className="w-10 h-10 text-rose-500" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            {te.titleLead}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {te.titleAccent}
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">
            {te.subtitle}
          </p>
        </div>

        {/* Mock output */}
        <div className="mb-12">
          <MockPanicOutput />
        </div>

        <div className="rounded-3xl border-2 border-rose-100 dark:border-rose-900/30 p-10 md:p-14 text-center mb-12 card-shadow">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-[var(--beige)] text-[var(--gold-deep)]">
            <RocketIcon className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-ink mb-3">{te.launchTitle}</h2>
          <p className="text-foreground/60 max-w-md mx-auto mb-8 text-sm leading-relaxed">
            {te.launchBody}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/premium"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
              style={{ background: "var(--gradient-gold)" }}>
              {te.getUnlimited}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 rtl:rotate-180"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/ai-assistant"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-foreground font-semibold border border-border/70 hover:bg-accent transition-all">
              {te.tryAiChat}
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold text-center mb-8">{te.whatsComing}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {te.features.map((f, i) => (
              <div key={f.title} className="rounded-2xl border border-border/50 bg-card p-6 card-shadow opacity-80">
                <div className="text-2xl mb-3">{FEATURE_ICONS[i]}</div>
                <h3 className="font-semibold text-ink text-sm mb-1.5">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
