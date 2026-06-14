import { useState } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { PremiumGate } from "@/components/PremiumGate";
import { StudyFlowIcon, LightbulbIcon, ProfileIcon, ClockIcon } from "@/components/ToolIcons";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { aiGenerate, recordQuizResult, mcqCorrectIndex, type MCQ, type StudyBrief } from "@/lib/ai/aiTools";

type Step = "input" | "brief" | "quiz" | "done";

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}


export function StudyFlowPage() {
  const { t } = useI18n();
  const tf = t.studyFlow;
  const th = t.studyHistory;

  const [step, setStep] = useState<Step>("input");
  const [subject, setSubject] = useState("");
  const [material, setMaterial] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [brief, setBrief] = useState<StudyBrief | null>(null);
  const [questions, setQuestions] = useState<MCQ[]>([]);
  const [current, setCurrent] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function reset() {
    setStep("input");
    setSubject("");
    setMaterial("");
    setError("");
    setBrief(null);
    setQuestions([]);
    setCurrent(0);
    setPicks([]);
    setRevealed(false);
    setSaved(false);
  }

  async function buildSession() {
    const text = material.trim();
    if (!text) { setError(tf.errEmpty); return; }
    if (text.length < 20) { setError(tf.errShort); return; }
    setLoading(true); setError("");
    try {
      const result = await aiGenerate<StudyBrief>("summary", text);
      if (!result?.summary) { setError(tf.errFailed); return; }
      setBrief(result);
      setStep("brief");
    } catch (e) {
      setError((e as Error).message === "connection" ? tf.errConnection : tf.errFailed);
    } finally {
      setLoading(false);
    }
  }

  async function buildQuiz() {
    setLoading(true); setError("");
    try {
      const result = await aiGenerate<{ questions?: MCQ[] }>("mcq", material.trim(), { count: 5 });
      const qs = (result?.questions ?? []).filter((q) => Array.isArray(q.options) && q.options.length >= 2);
      if (qs.length === 0) { setError(tf.errFailed); return; }
      setQuestions(qs);
      setCurrent(0);
      setPicks([]);
      setRevealed(false);
      setStep("quiz");
    } catch (e) {
      setError((e as Error).message === "connection" ? tf.errConnection : tf.errFailed);
    } finally {
      setLoading(false);
    }
  }

  function pick(optionIndex: number) {
    if (revealed) return;
    setPicks((p) => { const n = [...p]; n[current] = optionIndex; return n; });
    setRevealed(true);
  }

  async function advance() {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setRevealed(picks[current + 1] !== undefined);
      return;
    }
    // finished — compute & record
    const correct = questions.reduce((acc, q, i) => acc + (picks[i] === mcqCorrectIndex(q) ? 1 : 0), 0);
    setStep("done");
    setSaving(true);
    await recordQuizResult({
      topic: subject.trim() || material.trim().slice(0, 60),
      totalQuestions: questions.length,
      correctAnswers: correct,
      quizType: "study-flow",
    });
    setSaving(false);
    setSaved(true);
  }

  const score = questions.reduce((acc, q, i) => acc + (picks[i] === mcqCorrectIndex(q) ? 1 : 0), 0);
  const pct = questions.length ? score / questions.length : 0;
  const scoreMsg = pct >= 0.8 ? tf.scoreHigh : pct >= 0.5 ? tf.scoreMid : tf.scoreLow;

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-14">
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center" style={{ background: "color-mix(in oklab,var(--gold) 15%,var(--beige))" }}>
              <StudyFlowIcon className="w-10 h-10 text-[var(--gold-deep)]" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            {tf.titleLead}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {tf.titleAccent}
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">{tf.subtitle}</p>
        </div>

        <PremiumGate toolName={`${tf.titleLead} ${tf.titleAccent}`}>
          {/* STEP: input */}
          {step === "input" && (
            <div className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 card-shadow space-y-5">
              <div>
                <label className="text-sm font-semibold text-ink block mb-2">{tf.subjectLabel}</label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={tf.subjectPlaceholder}
                  className="w-full rounded-xl border border-border/70 bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-ink block mb-2">{tf.inputLabel}</label>
                <textarea
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  placeholder={tf.inputPlaceholder}
                  rows={9}
                  className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                />
                <p className="text-xs text-muted-foreground mt-2">{tf.chars(material.length)}</p>
              </div>
              {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
              <button
                onClick={buildSession}
                disabled={loading || !material.trim()}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:scale-[1.01]"
                style={{ background: "var(--gradient-gold)" }}
              >
                {loading ? <><Spinner /> {tf.building}</> : tf.buildBtn}
              </button>
            </div>
          )}

          {/* STEP: brief */}
          {step === "brief" && brief && (
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-[var(--gold-deep)]" style={{ background: "color-mix(in oklab,var(--gold) 12%,white)" }}>
                {tf.briefBadge}
              </span>
              <div className="rounded-2xl border border-border/60 bg-card p-5">
                <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{tf.summaryTitle}</p>
                <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">{brief.summary}</p>
              </div>
              {brief.key_points && brief.key_points.length > 0 && (
                <div className="rounded-2xl border border-border/60 bg-card p-5">
                  <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{tf.keyPointsTitle}</p>
                  <ul className="space-y-1.5">
                    {brief.key_points.map((p, i) => <li key={i} className="text-sm text-foreground/80 flex gap-2"><span className="text-[var(--gold)]">•</span>{p}</li>)}
                  </ul>
                </div>
              )}
              {brief.mnemonics && brief.mnemonics.length > 0 && (
                <div className="rounded-2xl border border-[var(--gold-soft)]/50 bg-[var(--beige)]/50 p-5">
                  <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{tf.mnemonicsTitle}</p>
                  {brief.mnemonics.map((m, i) => <p key={i} className="text-sm font-medium text-ink">{m}</p>)}
                </div>
              )}
              {brief.clinical_pearls && brief.clinical_pearls.length > 0 && (
                <div className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30 p-5">
                  <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wide mb-2">{tf.pearlsTitle}</p>
                  {brief.clinical_pearls.map((p, i) => <p key={i} className="text-sm text-blue-800 dark:text-blue-200">{p}</p>)}
                </div>
              )}
              {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={buildQuiz}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:scale-[1.01]"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  {loading ? <><Spinner /> {tf.buildingQuiz}</> : tf.testBtn}
                </button>
                <button onClick={reset} className="px-6 py-3 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent transition-colors">
                  {tf.startOver}
                </button>
              </div>
            </div>
          )}

          {/* STEP: quiz */}
          {step === "quiz" && questions[current] && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-[var(--gold-deep)]" style={{ background: "color-mix(in oklab,var(--gold) 12%,white)" }}>
                  {tf.quizBadge}
                </span>
                <span className="text-xs text-muted-foreground">{tf.questionProgress(current + 1, questions.length)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%`, background: "var(--gradient-gold)" }} />
              </div>
              <div className="rounded-2xl border border-border/60 bg-card p-5">
                <p className="font-semibold text-ink mb-4">{questions[current].question}</p>
                <div className="space-y-2">
                  {questions[current].options.map((opt, j) => {
                    const isCorrect = j === mcqCorrectIndex(questions[current]);
                    const isPicked = picks[current] === j;
                    let cls = "bg-muted/40 hover:bg-accent/60 border-border/60";
                    if (revealed && isCorrect) cls = "bg-green-50 dark:bg-green-950/30 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 font-medium";
                    else if (revealed && isPicked) cls = "bg-red-50 dark:bg-red-950/30 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300";
                    return (
                      <button
                        key={j}
                        onClick={() => pick(j)}
                        disabled={revealed}
                        className={`w-full text-start text-sm px-4 py-2.5 rounded-xl border transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {revealed && (
                  <p className="text-xs text-muted-foreground border-t border-border/50 pt-3 mt-4 flex gap-1.5">
                    <LightbulbIcon className="w-3.5 h-3.5 text-[var(--gold)] flex-shrink-0 mt-0.5" />
                    <span><span className="font-semibold text-[var(--gold-deep)]">{tf.explanationLabel}: </span>{questions[current].explanation}</span>
                  </p>
                )}
              </div>
              {revealed && (
                <button
                  onClick={advance}
                  className="w-full px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all hover:scale-[1.01]"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  {current < questions.length - 1 ? tf.nextBtn : tf.finishBtn}
                </button>
              )}
            </div>
          )}

          {/* STEP: done */}
          {step === "done" && (
            <div className="space-y-5">
              <div className="rounded-3xl border-2 border-[var(--gold-soft)]/50 overflow-hidden text-center"
                style={{ background: "linear-gradient(145deg, var(--beige), color-mix(in oklab, var(--gold) 6%, var(--card)))" }}>
                <div className="h-1.5" style={{ background: "var(--gradient-gold)" }} />
                <div className="p-8">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-[var(--gold-deep)] mb-4" style={{ background: "color-mix(in oklab,var(--gold) 12%,white)" }}>
                    {tf.resultsBadge}
                  </span>
                  <p className="text-3xl font-bold text-ink mb-2">{tf.scoreLine(score, questions.length)}</p>
                  <p className="text-sm text-foreground/70 max-w-sm mx-auto mb-3">{scoreMsg}</p>
                  <p className="text-xs text-muted-foreground">{saving ? tf.saving : saved ? tf.savedNote : ""}</p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold mb-3">{tf.reviewTitle}</p>
                <div className="space-y-3">
                  {questions.map((q, i) => {
                    const ci = mcqCorrectIndex(q);
                    const ok = picks[i] === ci;
                    return (
                      <div key={i} className="rounded-2xl border border-border/60 bg-card p-4">
                        <p className="text-sm font-medium text-ink mb-2">{i + 1}. {q.question}</p>
                        <p className="text-xs text-green-700 dark:text-green-400"><span className="font-semibold">{tf.correctLabel}: </span>{q.options[ci]}</p>
                        {!ok && picks[i] !== undefined && (
                          <p className="text-xs text-red-600 dark:text-red-400 mt-0.5"><span className="font-semibold">{tf.yourAnswerLabel}: </span>{q.options[picks[i]]}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={reset} className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all hover:scale-[1.01]" style={{ background: "var(--gradient-gold)" }}>
                  {tf.againBtn}
                </button>
                <Link href="/study-profile" className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent transition-colors">
                  <ProfileIcon className="w-4 h-4" /> {tf.viewProfile}
                </Link>
                <Link href="/study-history" className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent transition-colors">
                  <ClockIcon className="w-4 h-4" /> {th.viewHistory}
                </Link>
              </div>
            </div>
          )}
        </PremiumGate>
      </main>
      <SiteFooter />
    </div>
  );
}
