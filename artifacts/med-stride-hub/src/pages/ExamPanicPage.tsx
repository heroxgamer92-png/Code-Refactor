import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";

const FEATURES = [
  { icon: "⚡", title: "60-Second Summary", desc: "Drop any topic and get a rapid high-yield summary in under a minute. No fluff — only what you need to pass." },
  { icon: "🏆", title: "High-Yield Focus", desc: "AI identifies and surfaces the most commonly tested concepts in your topic automatically." },
  { icon: "🧠", title: "Mnemonics on Demand", desc: "Memorable acronyms and mnemonics generated for complex drug lists, classifications, and criteria." },
  { icon: "⚠️", title: "Common Pitfalls", desc: "The mistakes most students make — flagged clearly so you don't fall into the same traps." },
  { icon: "📐", title: "Formula Sheets", desc: "Engineering students get instant formula breakdowns with units, derivations, and common applications." },
  { icon: "🎯", title: "Exam Strategy Tips", desc: "Time management, guessing strategies, and topic prioritization advice tailored to your exam type." },
];

function MockPanicOutput() {
  return (
    <div className="rounded-2xl border border-rose-100 dark:border-rose-900/30 bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-950/20 dark:to-red-950/20 overflow-hidden">
      <div className="h-1 bg-rose-400" />
      <div className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest">⚡ Exam Panic Mode — Active</span>
          <span className="text-[0.65rem] px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">Topic: Respiratory Failure</span>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 p-4">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--gold-deep)] mb-2">🏆 High-Yield Points</p>
            <ul className="text-xs space-y-1.5 text-foreground/80">
              <li>• Type 1 (Hypoxic): PaO₂ &lt;60 mmHg, normal/low PaCO₂ — lung failure</li>
              <li>• Type 2 (Hypercapnic): PaO₂ &lt;60 + PaCO₂ &gt;50 — pump failure</li>
              <li>• Berlin criteria for ARDS: acute onset, bilateral infiltrates, PF ratio &lt;300</li>
              <li>• First-line: Treat underlying cause + supplemental O₂ (target SpO₂ 94-98%)</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 p-4">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-rose-500 mb-2">⚠️ Common Pitfalls</p>
            <ul className="text-xs space-y-1.5 text-foreground/80">
              <li>• Don't give high-flow O₂ to COPD patients (hypoxic drive risk)</li>
              <li>• Respiratory alkalosis = early sign of hypoxia, not always hyperventilation disorder</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 p-4">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-purple-500 mb-2">🧠 Mnemonic</p>
            <p className="text-xs text-foreground/80"><strong>ARDS:</strong> Acute onset, Radiographic bilateral, Decreased PF, Severe non-cardiac</p>
          </div>
        </div>
        <p className="text-[0.65rem] text-muted-foreground mt-4 text-center">Simulated preview — real AI integration coming in Phase 2</p>
      </div>
    </div>
  );
}

export function ExamPanicPage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose-200 bg-rose-50 dark:bg-rose-950/20 dark:border-rose-800 text-xs font-semibold text-rose-600 dark:text-rose-400 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
            Phase 2 — In Active Development
          </span>
        </div>

        <div className="text-center mb-16">
          <div className="text-6xl mb-5">⚡</div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            Exam Panic{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Mode
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">
            Exam in 2 hours? No problem. Drop any topic and get an instant, AI-generated high-yield summary with mnemonics, pitfalls, and everything you actually need to pass.
          </p>
        </div>

        {/* Mock output */}
        <div className="mb-12">
          <MockPanicOutput />
        </div>

        <div className="rounded-3xl border-2 border-rose-100 dark:border-rose-900/30 p-10 md:p-14 text-center mb-12 card-shadow">
          <div className="text-4xl mb-4">🚀</div>
          <h2 className="text-2xl font-bold text-ink mb-3">Exam Panic Mode — Phase 2</h2>
          <p className="text-foreground/60 max-w-md mx-auto mb-8 text-sm leading-relaxed">
            Currently in development with deep medical and engineering knowledge bases. Premium users get full unlimited access from day one of launch.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/premium"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
              style={{ background: "var(--gradient-gold)" }}>
              Get Unlimited Access
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/ai-assistant"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-foreground font-semibold border border-border/70 hover:bg-accent transition-all">
              Try AI Chat Now →
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold text-center mb-8">What Exam Panic Mode delivers</p>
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
      </main>
      <SiteFooter />
    </div>
  );
}
