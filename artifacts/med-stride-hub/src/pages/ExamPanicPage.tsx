import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { PremiumGate } from "@/components/PremiumGate";
import { LightbulbIcon } from "@/components/ToolIcons";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { aiGenerate, logLearningEvent, mcqCorrectIndex, type MCQ, type StudyBrief } from "@/lib/ai/aiTools";

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}

export function ExamPanicPage() {
  const { t } = useI18n();
  const tp = t.examPanic;

  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [brief, setBrief] = useState<StudyBrief | null>(null);

  const [quiz, setQuiz] = useState<MCQ[]>([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  function buildText(topicValue: string): string {
    return `High-yield, last-minute exam revision for the topic: ${topicValue}. Cover the most commonly tested concepts, the core facts students must know, and the most common mistakes.`;
  }

  async function cram() {
    const value = topic.trim();
    if (!value) { setError(tp.errEmpty); return; }
    setLoading(true); setError(""); setBrief(null); setQuiz([]); setRevealed({});
    try {
      const result = await aiGenerate<StudyBrief>("summary", buildText(value));
      if (!result?.summary) { setError(tp.errFailed); return; }
      setBrief(result);
      logLearningEvent("exam_panic", { topic: value });
    } catch (e) {
      setError((e as Error).message === "connection" ? tp.errConnection : tp.errFailed);
    } finally {
      setLoading(false);
    }
  }

  async function addQuiz() {
    setQuizLoading(true);
    try {
      const result = await aiGenerate<{ questions?: MCQ[] }>("mcq", buildText(topic.trim()), { count: 5 });
      setQuiz((result?.questions ?? []).filter((q) => Array.isArray(q.options) && q.options.length >= 2));
    } catch {
      /* silent — brief already shown */
    } finally {
      setQuizLoading(false);
    }
  }

  function reset() {
    setTopic(""); setError(""); setBrief(null); setQuiz([]); setRevealed({});
  }

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-14">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center" style={{ background: "color-mix(in oklab,var(--gold) 15%,var(--beige))" }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-[var(--gold-deep)]"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2" /><path d="M5 3 2 6" /><path d="m22 6-3-3" /></svg>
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
          <div className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 card-shadow">
            <label className="text-sm font-semibold text-ink block mb-2">{tp.topicLabel}</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") cram(); }}
                placeholder={tp.topicPlaceholder}
                className="flex-1 rounded-xl border border-border/70 bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
              />
              <button
                onClick={cram}
                disabled={loading || !topic.trim()}
                className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:scale-[1.02]"
                style={{ background: "var(--gradient-gold)" }}
              >
                {loading ? <><Spinner /> {tp.cramming}</> : tp.cramBtn}
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">{tp.tip}</p>
            {error && <p className="text-sm text-red-600 dark:text-red-400 mt-3">{error}</p>}
          </div>

          {brief && (
            <div className="space-y-4 mt-6">
              <div className="rounded-2xl border border-border/60 bg-card p-5">
                <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{tp.briefTitle}</p>
                <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">{brief.summary}</p>
              </div>

              {brief.key_points && brief.key_points.length > 0 && (
                <div className="rounded-2xl border border-border/60 bg-card p-5">
                  <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{tp.highYieldTitle}</p>
                  <ul className="space-y-1.5">
                    {brief.key_points.map((p, i) => <li key={i} className="text-sm text-foreground/80 flex gap-2"><span className="text-[var(--gold)]">•</span>{p}</li>)}
                  </ul>
                </div>
              )}

              {brief.mnemonics && brief.mnemonics.length > 0 && (
                <div className="rounded-2xl border border-[var(--gold-soft)]/50 bg-[var(--beige)]/50 p-5">
                  <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{tp.mnemonicTitle}</p>
                  {brief.mnemonics.map((m, i) => <p key={i} className="text-sm font-medium text-ink">{m}</p>)}
                </div>
              )}

              {brief.clinical_pearls && brief.clinical_pearls.length > 0 && (
                <div className="rounded-2xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 p-5">
                  <p className="text-xs font-semibold text-red-700 dark:text-red-300 uppercase tracking-wide mb-2">{tp.pitfallsTitle}</p>
                  {brief.clinical_pearls.map((p, i) => <p key={i} className="text-sm text-red-800 dark:text-red-200">{p}</p>)}
                </div>
              )}

              {/* Rapid-fire check */}
              {quiz.length === 0 ? (
                <button
                  onClick={addQuiz}
                  disabled={quizLoading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent transition-colors disabled:opacity-50"
                >
                  {quizLoading ? <><Spinner /> {tp.rapidLoading}</> : tp.rapidBtn}
                </button>
              ) : (
                <div className="rounded-2xl border border-border/60 bg-card p-5">
                  <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-3">{tp.rapidTitle}</p>
                  <div className="space-y-4">
                    {quiz.map((q, i) => {
                      const ci = mcqCorrectIndex(q);
                      const show = revealed[i];
                      return (
                        <div key={i} className="border-t border-border/50 pt-3 first:border-t-0 first:pt-0">
                          <p className="text-sm font-medium text-ink mb-2">{i + 1}. {q.question}</p>
                          <ul className="space-y-1 mb-2">
                            {q.options.map((opt, j) => (
                              <li key={j} className={`text-sm px-3 py-1.5 rounded-lg ${show && j === ci ? "bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 font-medium" : "bg-muted/40"}`}>{opt}</li>
                            ))}
                          </ul>
                          {show ? (
                            <p className="text-xs text-muted-foreground flex gap-1.5">
                              <LightbulbIcon className="w-3.5 h-3.5 text-[var(--gold)] flex-shrink-0 mt-0.5" />
                              <span><span className="font-semibold text-[var(--gold-deep)]">{tp.explanationLabel}: </span>{q.explanation}</span>
                            </p>
                          ) : (
                            <button onClick={() => setRevealed((r) => ({ ...r, [i]: true }))} className="text-xs font-semibold text-[var(--gold-deep)] hover:underline">
                              {tp.showAnswer}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {tp.newTopic}
              </button>
            </div>
          )}
        </PremiumGate>
      </main>
      <SiteFooter />
    </div>
  );
}
