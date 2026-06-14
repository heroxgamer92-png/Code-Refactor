import { useState } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { PremiumGate } from "@/components/PremiumGate";
import { PlannerIcon, CalendarIcon, FocusIcon, LightbulbIcon } from "@/components/ToolIcons";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { aiChatComplete, parseJsonReply, logLearningEvent } from "@/lib/ai/aiTools";

interface PlanItem {
  subject: string;
  duration: string;
  detail: string;
}
interface PlanDay {
  label: string;
  items: PlanItem[];
}
interface StudyPlan {
  schedule: PlanDay[];
  tips: string[];
}

const STORAGE_KEY = "zm_study_plan";

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}

function loadSaved(): StudyPlan | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StudyPlan) : null;
  } catch {
    return null;
  }
}

export function StudyPlannerPage() {
  const { t } = useI18n();
  const tp = t.studyPlanner;

  const [subjects, setSubjects] = useState("");
  const [examDate, setExamDate] = useState("");
  const [hours, setHours] = useState("2");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [plan, setPlan] = useState<StudyPlan | null>(() => loadSaved());
  const [fromStorage, setFromStorage] = useState<boolean>(() => loadSaved() !== null);

  async function build() {
    const subj = subjects.trim();
    if (!subj || !examDate) { setError(tp.errEmpty); return; }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const exam = new Date(examDate);
    const daysAway = Math.ceil((exam.getTime() - today.getTime()) / 86_400_000);
    if (Number.isNaN(daysAway) || daysAway <= 0) { setError(tp.errPast); return; }

    setLoading(true); setError("");
    const hoursPerDay = Math.max(1, Math.min(16, Number(hours) || 2));
    const prompt =
      `Create a focused exam revision plan. Subjects: ${subj}. ` +
      `The exam is in ${daysAway} day(s). The student can study about ${hoursPerDay} hour(s) per day. ` +
      `Build a day-by-day schedule from today until the exam, distributing the subjects sensibly, ` +
      `front-loading harder topics, adding review days, and keeping the day before the exam light. ` +
      `Return ONLY valid JSON, no markdown, no commentary, in exactly this shape: ` +
      `{"schedule":[{"label":"Day 1 — focus area","items":[{"subject":"...","duration":"2h","detail":"what to do"}]}],"tips":["..."]}`;

    try {
      const raw = await aiChatComplete(prompt);
      const parsed = parseJsonReply<StudyPlan>(raw);
      if (!parsed?.schedule?.length) { setError(tp.errFailed); return; }
      const clean: StudyPlan = {
        schedule: parsed.schedule.filter((d) => d && Array.isArray(d.items)),
        tips: Array.isArray(parsed.tips) ? parsed.tips : [],
      };
      setPlan(clean);
      setFromStorage(false);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clean)); } catch { /* quota */ }
      logLearningEvent("study_plan", { subjects: subj, daysAway, hoursPerDay });
    } catch (e) {
      setError((e as Error).message === "connection" ? tp.errConnection : tp.errFailed);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setPlan(null); setFromStorage(false); setError("");
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  }

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-14">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center" style={{ background: "color-mix(in oklab,var(--gold) 15%,var(--beige))" }}>
              <PlannerIcon className="w-10 h-10 text-[var(--gold-deep)]" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            {tp.titleLead}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {tp.titleAccent}
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">{tp.subtitle}</p>
        </div>

        <PremiumGate toolName={`${tp.titleLead} ${tp.titleAccent}`}>
          {!plan && (
            <div className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 card-shadow space-y-4">
              <div>
                <label className="text-sm font-semibold text-ink block mb-2">{tp.subjectsLabel}</label>
                <input
                  value={subjects}
                  onChange={(e) => setSubjects(e.target.value)}
                  placeholder={tp.subjectsPlaceholder}
                  className="w-full rounded-xl border border-border/70 bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-ink block mb-2">{tp.dateLabel}</label>
                  <input
                    type="date"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    className="w-full rounded-xl border border-border/70 bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-ink block mb-2">{tp.hoursLabel}</label>
                  <input
                    type="number"
                    min={1}
                    max={16}
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    className="w-full rounded-xl border border-border/70 bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                  />
                </div>
              </div>
              <button
                onClick={build}
                disabled={loading || !subjects.trim() || !examDate}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:scale-[1.01]"
                style={{ background: "var(--gradient-gold)" }}
              >
                {loading ? <><Spinner /> {tp.building}</> : tp.buildBtn}
              </button>
              <p className="text-xs text-muted-foreground">{tp.tip}</p>
              {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
            </div>
          )}

          {plan && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-[var(--gold-deep)]" />
                  <h2 className="text-xl font-bold text-ink">{tp.planTitle}</h2>
                </div>
                <button onClick={reset} className="text-sm font-semibold text-[var(--gold-deep)] hover:underline">
                  {tp.newPlan}
                </button>
              </div>
              {fromStorage && <p className="text-xs text-muted-foreground -mt-3">{tp.savedNote}</p>}

              <div className="space-y-3">
                {plan.schedule.map((day, i) => (
                  <div key={i} className="rounded-2xl border border-border/60 bg-card p-5">
                    <p className="text-sm font-semibold text-[var(--gold-deep)] mb-3">{day.label}</p>
                    <div className="space-y-2.5">
                      {day.items.map((item, j) => (
                        <div key={j} className="flex gap-3">
                          <span className="text-xs font-semibold text-white px-2 py-0.5 rounded-md h-fit whitespace-nowrap" style={{ background: "var(--gradient-gold)" }}>{item.duration}</span>
                          <div>
                            <p className="text-sm font-medium text-ink">{item.subject}</p>
                            {item.detail && <p className="text-xs text-foreground/60">{item.detail}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {plan.tips.length > 0 && (
                <div className="rounded-2xl border border-[var(--gold-soft)]/50 bg-[var(--beige)]/50 p-5">
                  <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <LightbulbIcon className="w-4 h-4 text-[var(--gold)]" /> {tp.tipsTitle}
                  </p>
                  <ul className="space-y-1.5">
                    {plan.tips.map((tip, i) => <li key={i} className="text-sm text-foreground/80 flex gap-2"><span className="text-[var(--gold)]">•</span>{tip}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-3">{tp.focusLabel}</p>
            <Link href="/focus" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent transition-colors">
              <FocusIcon className="w-4 h-4 text-[var(--gold-deep)]" /> {tp.openFocus}
            </Link>
          </div>
        </PremiumGate>
      </main>
      <SiteFooter />
    </div>
  );
}
