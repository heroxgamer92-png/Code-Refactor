import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { StudyTwinIcon, ForumIcon, FocusIcon } from "@/components/ToolIcons";

const FEATURES = [
  { icon: <ForumIcon className="w-6 h-6" />, title: "Socratic Dialogue", desc: "Your Twin asks you questions, challenges your answers, and helps you think deeper — not just memorize." },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="9" cy="9" r="6" /><path d="M15 15l6 6M9 3v6M6 6h6" /></svg>, title: "Clinical Case Roleplay", desc: "For medical students: present symptoms, order investigations, and receive feedback on your diagnostic reasoning." },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>, title: "Engineering Problem Solving", desc: "Walk through calculations, derive formulas, and debug design problems with guided AI assistance." },
  { icon: <StudyTwinIcon className="w-6 h-6" />, title: "Oral Exam Simulation", desc: "Practice viva voce and oral exams with realistic AI-driven questioning." },
  { icon: <FocusIcon className="w-6 h-6" />, title: "Weak Spot Targeting", desc: "Twin remembers which concepts you struggle with and proactively revisits them." },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>, title: "Bilingual Support", desc: "Study in English or Arabic — your Twin adapts to your preferred language seamlessly." },
];

function MockConversation() {
  const msgs = [
    { role: "twin", text: "Let's test your understanding of myocardial infarction. What's the first-line treatment for STEMI in the emergency setting?" },
    { role: "user", text: "Aspirin and primary PCI within 90 minutes of first medical contact." },
    { role: "twin", text: "Excellent. What if PCI isn't available within 120 minutes — what's your alternative and what are the contraindications?" },
    { role: "user", text: "Thrombolytic therapy — contraindicated in recent surgery, active bleeding, or prior hemorrhagic stroke." },
    { role: "twin", text: "Perfect. One more: Explain why morphine is now used cautiously in ACS management despite its pain-relieving properties." },
  ];
  return (
    <div className="rounded-2xl border border-violet-100 dark:border-violet-900/30 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/20 dark:to-purple-950/20 p-6 space-y-3">
      <p className="text-xs uppercase tracking-widest text-violet-600 dark:text-violet-400 font-bold mb-4">Preview — Study Twin Session (Cardiology)</p>
      {msgs.map((m, i) => (
        <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
          <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
            m.role === "twin" ? "text-white" : "bg-white dark:bg-white/10 border border-border/60 text-[var(--gold-deep)]"
          }`}
            style={m.role === "twin" ? { background: "var(--gradient-gold)" } : {}}>
            {m.role === "twin" ? "AI" : "Me"}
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
      <p className="text-[0.65rem] text-muted-foreground text-center pt-2">Simulated preview — actual AI integration coming in Phase 2</p>
    </div>
  );
}

export function StudyTwinPage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-200 bg-violet-50 dark:bg-violet-950/20 dark:border-violet-800 text-xs font-semibold text-violet-600 dark:text-violet-400 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Phase 2 — In Active Development
          </span>
        </div>

        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center bg-violet-100 dark:bg-violet-950/30">
              <StudyTwinIcon className="w-10 h-10 text-violet-500" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            Study{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Twin
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">
            Not just a chatbot — a study partner. Your AI Twin debates with you, tests your knowledge, runs clinical simulations, and targets your weak spots relentlessly.
          </p>
        </div>

        {/* Mock conversation */}
        <div className="mb-12">
          <MockConversation />
        </div>

        <div className="rounded-3xl border-2 border-violet-100 dark:border-violet-900/30 p-10 md:p-14 text-center mb-12 card-shadow">
          <div className="text-4xl mb-4">🚀</div>
          <h2 className="text-2xl font-bold text-ink mb-3">Study Twin launches in Phase 2</h2>
          <p className="text-foreground/60 max-w-md mx-auto mb-8 text-sm leading-relaxed">
            Study Twin will feature deep AI integration with medical and engineering-specific knowledge. Premium subscribers get early access on launch day.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/premium"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
              style={{ background: "var(--gradient-gold)" }}>
              Get Early Access
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/ai-assistant"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-foreground font-semibold border border-border/70 hover:bg-accent transition-all">
              Try AI Chat (Live Now) →
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold text-center mb-8">What your Study Twin will do</p>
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
