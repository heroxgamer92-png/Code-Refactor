import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { PlannerIcon, FocusIcon, FlashcardIcon } from "@/components/ToolIcons";

const FEATURES = [
  { icon: <PlannerIcon className="w-6 h-6" />, title: "AI-Generated Schedule", desc: "Input your exam dates and subjects — AI builds a complete revision timetable automatically." },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z" /></svg>, title: "Energy-Aware Planning", desc: "Schedules study sessions based on your productive hours and energy patterns." },
  { icon: <FocusIcon className="w-6 h-6" />, title: "Priority Weighting", desc: "Harder or higher-credit subjects automatically get more dedicated study time." },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" /></svg>, title: "Smart Reminders", desc: "Timely nudges for upcoming sessions, revision deadlines, and streak maintenance." },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>, title: "Progress Adjustment", desc: "Plan adapts dynamically if you fall behind or surge ahead of schedule." },
  { icon: <FlashcardIcon className="w-6 h-6" />, title: "Sync with Flashcards", desc: "Due flashcard reviews automatically slot into your daily study plan." },
];

export function StudyPlannerPage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-200 bg-sky-50 dark:bg-sky-950/20 dark:border-sky-800 text-xs font-semibold text-sky-600 dark:text-sky-400 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            Phase 2 — In Active Development
          </span>
        </div>

        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center bg-sky-100 dark:bg-sky-950/30">
              <PlannerIcon className="w-10 h-10 text-sky-500" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            Smart Study{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Planner
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">
            Stop guessing what to study and when. AI builds a personalized, dynamic revision schedule that keeps you on track without the overwhelm.
          </p>
        </div>

        {/* Mock planner UI */}
        <div className="rounded-3xl border border-sky-100 dark:border-sky-900/30 overflow-hidden mb-12 card-shadow">
          <div className="h-1.5 bg-sky-400" />
          <div className="p-8 bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-950/20 dark:to-blue-950/20">
            <p className="text-xs uppercase tracking-widest text-sky-600 dark:text-sky-400 font-bold mb-4">Preview — Your AI-Generated Week</p>
            <div className="grid grid-cols-7 gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                <div key={day} className="text-center">
                  <p className="text-[0.65rem] font-semibold text-muted-foreground mb-2">{day}</p>
                  <div className="space-y-1.5">
                    {i < 5 && (
                      <div className="rounded-lg text-[0.6rem] font-medium text-white p-1.5 text-center leading-tight"
                        style={{ background: "var(--gradient-gold)" }}>
                        {["Anatomy 2h", "Pharma 1.5h", "Biochem 2h", "Pathology 1h", "Review 2h"][i]}
                      </div>
                    )}
                    {i === 5 && <div className="rounded-lg text-[0.6rem] font-medium bg-sky-200 dark:bg-sky-900 text-sky-700 dark:text-sky-300 p-1.5 text-center">Mock Exam</div>}
                    {i === 6 && <div className="rounded-lg text-[0.6rem] font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 p-1.5 text-center">Rest Day</div>}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[0.65rem] text-muted-foreground mt-4 text-center">Sample layout — your actual plan adapts to your subjects and exams.</p>
          </div>
        </div>

        <div className="rounded-3xl border-2 border-sky-100 dark:border-sky-900/30 p-10 md:p-14 text-center mb-12 card-shadow">
          <div className="text-4xl mb-4">🚀</div>
          <h2 className="text-2xl font-bold text-ink mb-3">Available in Phase 2</h2>
          <p className="text-foreground/60 max-w-md mx-auto mb-8 text-sm leading-relaxed">
            Smart Study Planner is in active development. Premium subscribers will get early access the moment it launches.
          </p>
          <Link href="/premium"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
            style={{ background: "var(--gradient-gold)" }}>
            Secure Premium Access
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>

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

        <div className="mt-16 rounded-2xl border border-border/60 bg-card p-6 text-center card-shadow">
          <p className="text-sm text-muted-foreground mb-4">Use the Focus Mode to structure your study sessions now:</p>
          <Link href="/focus"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border border-border/60 hover:bg-accent transition-colors">
            ⏱ Open Focus Mode (Pomodoro Timer)
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
