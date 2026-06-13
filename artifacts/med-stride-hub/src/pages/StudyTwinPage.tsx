import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { StudyTwinIcon, ForumIcon, FocusIcon, RocketIcon } from "@/components/ToolIcons";
import { useI18n } from "@/lib/i18n/I18nProvider";

const FEATURE_ICONS = [
  <ForumIcon className="w-6 h-6" />,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="9" cy="9" r="6" /><path d="M15 15l6 6M9 3v6M6 6h6" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
  <StudyTwinIcon className="w-6 h-6" />,
  <FocusIcon className="w-6 h-6" />,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
];

function MockConversation() {
  const { t } = useI18n();
  const tt = t.studyTwin;
  return (
    <div className="rounded-2xl border border-violet-100 dark:border-violet-900/30 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/20 dark:to-purple-950/20 p-6 space-y-3">
      <p className="text-xs uppercase tracking-widest text-violet-600 dark:text-violet-400 font-bold mb-4">{tt.previewLabel}</p>
      {tt.conversation.map((m, i) => (
        <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
          <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
            m.role === "twin" ? "text-white" : "bg-white dark:bg-white/10 border border-border/60 text-[var(--gold-deep)]"
          }`}
            style={m.role === "twin" ? { background: "var(--gradient-gold)" } : {}}>
            {m.role === "twin" ? tt.aiAvatar : tt.meAvatar}
          </div>
          <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
            m.role === "twin"
              ? "bg-white dark:bg-white/10 border border-border/50 text-foreground/80"
              : "text-white"
          }`}
            style={m.role === "user" ? { background: "var(--gradient-gold)" } : {}}>
            {m.text}
          </div>
        </div>
      ))}
      <p className="text-[0.65rem] text-muted-foreground text-center pt-2">{tt.previewNote}</p>
    </div>
  );
}

export function StudyTwinPage() {
  const { t } = useI18n();
  const tt = t.studyTwin;
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-200 bg-violet-50 dark:bg-violet-950/20 dark:border-violet-800 text-xs font-semibold text-violet-600 dark:text-violet-400 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            {tt.phase}
          </span>
        </div>

        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center bg-violet-100 dark:bg-violet-950/30">
              <StudyTwinIcon className="w-10 h-10 text-violet-500" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            {tt.titleLead}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {tt.titleAccent}
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">
            {tt.subtitle}
          </p>
        </div>

        {/* Mock conversation */}
        <div className="mb-12">
          <MockConversation />
        </div>

        <div className="rounded-3xl border-2 border-violet-100 dark:border-violet-900/30 p-10 md:p-14 text-center mb-12 card-shadow">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-[var(--beige)] text-[var(--gold-deep)]">
            <RocketIcon className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-ink mb-3">{tt.launchTitle}</h2>
          <p className="text-foreground/60 max-w-md mx-auto mb-8 text-sm leading-relaxed">
            {tt.launchBody}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/premium"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
              style={{ background: "var(--gradient-gold)" }}>
              {tt.getEarly}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 rtl:rotate-180"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/ai-assistant"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-foreground font-semibold border border-border/70 hover:bg-accent transition-all">
              {tt.tryAiChat}
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold text-center mb-8">{tt.whatsComing}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tt.features.map((f, i) => (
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
