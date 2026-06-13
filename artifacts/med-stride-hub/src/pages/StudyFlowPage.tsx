import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";

const FEATURES = [
  { icon: "📄", title: "Upload Anything", desc: "PDFs, lecture slides, notes — AI reads and understands your material instantly." },
  { icon: "🗺️", title: "Personalized Study Path", desc: "Adaptive learning paths generated based on your level, pace, and weak spots." },
  { icon: "🧩", title: "Concept Breakdown", desc: "Complex topics decomposed into digestible modules with visual explanations." },
  { icon: "📝", title: "Auto-Generated Quizzes", desc: "MCQs, True/False, and open-ended questions generated directly from your material." },
  { icon: "🔁", title: "Spaced Repetition Built-In", desc: "Smart review scheduling based on forgetting curves to maximize retention." },
  { icon: "📊", title: "Progress Analytics", desc: "Visual tracking of mastery levels across topics and sessions." },
];

export function StudyFlowPage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        {/* Phase badge */}
        <div className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold-soft)]/60 bg-[var(--beige)]/70 text-xs font-semibold text-[var(--gold-deep)] tracking-wide">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Phase 2 — In Active Development
          </span>
        </div>

        {/* Hero */}
        <div className="text-center mb-16">
          <div className="text-6xl mb-5">🧠</div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            AI Study{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Flow
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">
            Your intelligent study companion. Upload your material, and let AI build a complete personalized learning experience tailored to your curriculum and pace.
          </p>
        </div>

        {/* Coming soon card */}
        <div className="rounded-3xl border-2 border-[var(--gold-soft)]/50 overflow-hidden mb-12"
          style={{ background: "linear-gradient(145deg, var(--beige), color-mix(in oklab, var(--gold) 6%, white))" }}>
          <div className="h-1.5" style={{ background: "var(--gradient-gold)" }} />
          <div className="p-10 md:p-14 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 text-3xl"
              style={{ background: "color-mix(in oklab,var(--gold) 15%,var(--beige))" }}>
              🚀
            </div>
            <h2 className="text-2xl font-bold text-ink mb-3">Launching in Phase 2</h2>
            <p className="text-foreground/60 max-w-md mx-auto mb-8 text-sm leading-relaxed">
              AI Study Flow is currently in development and will be available for Premium subscribers in Phase 2. Your account will be automatically upgraded with access when it launches.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/premium"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
                style={{ background: "var(--gradient-gold)" }}>
                Get Premium Access
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link href="/flashcards"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-foreground font-semibold border border-border/70 hover:bg-accent transition-all">
                Use Flashcards (Live Now)
              </Link>
            </div>
          </div>
        </div>

        {/* Feature preview grid */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold text-center mb-8">What's coming</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border/50 bg-card p-6 card-shadow opacity-80">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-ink text-sm mb-1.5">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation to live tools */}
        <div className="mt-16 rounded-2xl border border-border/60 bg-card p-6 text-center card-shadow">
          <p className="text-sm text-muted-foreground mb-4">Already live and ready to use:</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { label: "AI Chat Assistant", href: "/ai-assistant", icon: "🤖" },
              { label: "Flashcard System", href: "/flashcards", icon: "🗂" },
              { label: "Focus Mode", href: "/focus", icon: "⏱" },
              { label: "Community Forum", href: "/forum", icon: "💬" },
            ].map((t) => (
              <Link key={t.href} href={t.href}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-border/60 hover:bg-accent hover:border-border transition-colors">
                <span>{t.icon}</span>{t.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
